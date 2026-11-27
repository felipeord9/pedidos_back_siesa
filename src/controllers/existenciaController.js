const ExistenciaService = require("../services/existenciaService");

const findAllExistencias = async (req, res, next) => {
  try {
    const data = await ExistenciaService.find();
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


module.exports = {
  findAllExistencias,
};