
const fs = require("fs/promises");
const path = require("path");

const biT461Service = require("./biT461Service");

// Rutas de los archivos
const CACHE_DIR = path.join(__dirname, "../../cache");
const CACHE_FILE = path.join(CACHE_DIR, "inventario.json");
const TEMP_FILE = path.join(CACHE_DIR, "inventario.tmp.json");

// Caché en memoria
let inventarioCache = null;

// Evitar dos actualizaciones simultáneas
let actualizando = false;

// 1. Cargar archivo JSON a memoria
const cargarCache = async () => {
  try {
    const contenido = await fs.readFile(CACHE_FILE, "utf8");

    inventarioCache = JSON.parse(contenido);

    console.log(
      `Inventario cargado desde archivo: ${inventarioCache.tama} registros`
    );

    return inventarioCache;

  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Error leyendo archivo de inventario:", error);
    }

    return null;
  }
};

// 2. Ejecutar consulta SQL y actualizar archivo
const actualizarCache = async () => {

  if (actualizando) {
    console.log("Ya existe una actualización en ejecución.");
    return inventarioCache;
  }

  actualizando = true;

  try {
    console.log("==================================");
    console.log("INICIANDO ACTUALIZACIÓN INVENTARIO");
    console.log("==================================");

    // Ejecutar consulta SQL
    const data = await biT461Service.find();

    // Validar respuesta
    if (!Array.isArray(data)) {
      throw new Error("La consulta no devolvió un arreglo válido.");
    }

    // Construir resultado
    const resultado = {
      status: "OK",
      tama: data.length,
      data,
      updatedAt: new Date().toISOString()
    };

    // Crear carpeta si no existe
    await fs.mkdir(CACHE_DIR, {
      recursive: true
    });

    // Guardar archivo temporal
    await fs.writeFile(
      TEMP_FILE,
      JSON.stringify(resultado),
      "utf8"
    );

    // Reemplazar archivo anterior
    await fs.rename(TEMP_FILE, CACHE_FILE);

    // Actualizar memoria
    inventarioCache = resultado;

    console.log("INVENTARIO ACTUALIZADO CORRECTAMENTE");
    console.log(`Total registros: ${resultado.tama}`);
    console.log(`Fecha: ${resultado.updatedAt}`);

    return resultado;

  } catch (error) {
    console.error("ERROR ACTUALIZANDO INVENTARIO:", error);

    // Conservar la última caché válida
    throw error;

  } finally {
    actualizando = false;
  }
};

// 3. Obtener inventario para los usuarios
const obtenerInventario = async () => {

  // Si ya está en memoria, devolver inmediatamente
  if (inventarioCache) {
    return inventarioCache;
  }

  // Si no está en memoria, leer archivo
  return await cargarCache();
};

// 4. Inicializar caché al arrancar backend
const inicializarCache = async () => {

  await fs.mkdir(CACHE_DIR, {
    recursive: true
  });

  const cache = await cargarCache();

  // Si existe archivo, no consultar SQL
  if (cache) {
    console.log("Caché de inventario disponible.");
    return cache;
  }

  // Si no existe, generar primera caché
  console.log("No existe caché. Generando primera carga...");

  return await actualizarCache();
};

// 5. Actualizar solo existencia
const actualizarSoloExistencias = async () => {
  if (actualizando) {
    throw new Error("Hay otra actualización de inventario en ejecución.");
  }

  actualizando = true;

  try {
    console.log("Actualizando únicamente las existencias...");

    // Obtener caché actual
    if (!inventarioCache) {
      await cargarCache();
    }

    if (!inventarioCache) {
      throw new Error("No existe una caché de inventario disponible.");
    }

    // Consultar exclusivamente existencias
    const existencias = await biT461Service.findExistencias();

    // Crear mapa para encontrar cada producto por extensión y bodega
    const mapaExistencias = new Map();

    existencias.forEach(item => {
      const llave = `${item.rowIdItemExt}-${String(item.bodega).trim()}`;

      mapaExistencias.set(llave, item);
    });

    // Actualizar únicamente los campos de existencia
    const nuevosDatos = inventarioCache.data.map(item => {
      const llave = `${item.rowIdItemExt}-${String(item.bodega).trim()}`;

      const existencia = mapaExistencias.get(llave);

      return {
        ...item,
        cantExistencia: existencia
          ? Number(existencia.cantExistencia || 0)
          : 0,
        fechaUltEntreda: existencia?.fechaUltEntreda || null,
        fechaUltSalida: existencia?.fechaUltSalida || null
      };
    });

    // Conservar las medianas y demás campos originales
    const resultado = {
      ...inventarioCache,
      data: nuevosDatos,
      tama: nuevosDatos.length,
      updatedExistenciasAt: new Date().toISOString()
    };

    // Guardar archivo temporal y reemplazar caché
    await fs.writeFile(
      TEMP_FILE,
      JSON.stringify(resultado),
      "utf8"
    );

    await fs.rename(TEMP_FILE, CACHE_FILE);

    // Actualizar caché en memoria
    inventarioCache = resultado;

    console.log("Existencias actualizadas correctamente.");

    return {
      status: "OK",
      tama: nuevosDatos.length,
      updatedExistenciasAt: resultado.updatedExistenciasAt
    };

  } catch (error) {
    console.error("Error actualizando existencias:", error);
    throw error;

  } finally {
    actualizando = false;
  }
};


module.exports = {
  cargarCache,
  actualizarCache,
  obtenerInventario,
  inicializarCache,
  actualizarSoloExistencias,
};
