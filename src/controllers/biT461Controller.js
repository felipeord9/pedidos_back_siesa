const BiT461Service = require("../services/biT461Service");
const InventarioCacheService = require("../services/inventarioCacheService");

const findAllRecords = async (req, res, next) => {
  try {
    const data = await InventarioCacheService.obtenerInventario();
    const tama = await data.length
    res.status(200).json({
      status: "OK",
      tama,
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

const getInventario = async (req, res) => {
  try {

    const resultado = await InventarioCacheService.obtenerInventario();

    if (!resultado) {
      return res.status(503).json({
        status: "ERROR",
        message: "El inventario todavía no está disponible."
      });
    }

    return res.status(200).json(resultado);

  } catch (error) {

    console.error("Error consultando inventario:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "No fue posible consultar el inventario."
    });

  }
};

const postActualizarExistencias = async (req, res) => {
  try {
    const resultado = await InventarioCacheService.actualizarSoloExistencias();

    return res.status(200).json({
      status: "OK",
      message: "Existencias actualizadas correctamente.",
      ...resultado
    });

  } catch (error) {
    console.error("Error actualizando existencias:", error);

    return res.status(500).json({
      status: "ERROR",
      message: error.message || "No fue posible actualizar las existencias."
    });
  }
};

const findGeneral = async (req, res, next) => {
  try {
    const data = await BiT461Service.find();
    const tama = await data.length
    res.status(200).json({
      status: "OK",
      tama,
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

const findAllWithOutFill = async (req, res, next) => {
  try {
    const data = await BiT461Service.findAll();

    res.status(200).json({
      status: "OK",
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

module.exports = {
  findAllRecords,
  getInventario,
  postActualizarExistencias,
  findGeneral,
  findAllWithOutFill
};