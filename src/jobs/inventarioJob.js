const cron = require("node-cron");

const {
  actualizarCache,
  inicializarCache
} = require("../services/inventarioCacheService");

const iniciarInventarioJob = async () => {

  console.log("Iniciando servicio de inventario...");

  // Cargar archivo existente o generar primera caché
  try {
    await inicializarCache();
  } catch (error) {
    console.error(
      "Error inicializando caché de inventario:",
      error
    );
  }

  // Programar actualización diaria a las 4:00 AM
  cron.schedule(
    "0 4 * * *",
    async () => {

      console.log("Iniciando actualización diaria de inventario...");

      try {
        await actualizarCache();

      } catch (error) {
        console.error(
          "Error en actualización diaria de inventario:",
          error
        );
      }

    },
    {
      timezone: "America/Bogota"
    }
  );

  console.log("Tarea de inventario programada para las 4:00 AM.");
};

module.exports = iniciarInventarioJob;
