
const { models } = require("../libs/sqlServer");
const { Op } = require("sequelize");
const biT461Service = require("./biT461Service");

const find = async () => {
  const year = new Date().getFullYear();

  const fechaInicio = `${year}-01-01`;
  const fechaFin = `${year}-12-31`;

  // 1. Consultar existencias
  const existencias = await models.Existencia.findAll({
    attributes: [
      "idItemExt",
      "cantExistencia",
      "fechaUltEntreda",
      "fechaUltSalida"
    ],

    where: {
      [Op.and]: [
        {
          fechaUltEntreda: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        },
        /* {
          fechaUltSalida: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        }, */
        {
          cantExistencia: {
            [Op.ne]: 0
          }
        }
      ]
    },

    include: [
      {
        model: models.ExtensionItem,
        as: "extItem",
        attributes: ["id"],
        where: {
          estado: 1
        },
        include: [
          {
            model: models.Item,
            as: "item",
            attributes: [
              "codigo",
              "descripcion",
              "um"
            ],
            order: [["codigo", "ASC"]],
            where: {
              tipo: [1, 3],
              indicadorVenta: 1,
              tipoInventario: {
                [Op.notIn]: [
                  "IV140504",
                  "IV143030",
                  "IV141002",
                  "IV143515",
                  "IV143535",
                  "IV145505"
                ]
              }
            }
          }
        ]
      },
      {
        association: "bodega",
        attributes: ["rowId"]
      }
    ]
  });
/* 
  // 2. Consultar mediana anual
  const medianas = await biT461Service.find();

  // 3. Crear mapa de medianas por artículo y bodega
  const mapaMedianas = new Map();

  medianas.forEach(item => {
    const key = `${item.rowIdItemExt}_${item.bodega}`;

    mapaMedianas.set(key, item.medianaAnual);
  });

  // 4. Construir respuesta de existencias
  const resultadoExistencias = existencias.map(registro => {
    const item = registro.get({ plain: true });

    const rowIdItemExt = item.idItemExt;
    const bodega = item.bodega?.rowId;

    const key = `${rowIdItemExt}_${bodega}`;

    return {
      rowIdItemExt,
      codigo: item.extItem.item.codigo,
      descripcion: item.extItem.item.descripcion,
      um: item.extItem.item.um,
      bodega: String(bodega),
      cantExistencia: item.cantExistencia,
      fechaUltEntreda: item.fechaUltEntreda,
      fechaUltSalida: item.fechaUltSalida,
      medianaAnual: mapaMedianas.get(key) ?? null
    };
  }); */

  return existencias;
};

/* const find = async () => {
const year = new Date().getFullYear();

const fechaInicio = `${year}-01-01`;
  const fechaFin = `${year}-12-31`;

  const existencia = await models.Existencia.findAll({
    where: {
      [Op.and]: [
        {
          fechaUltEntreda: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        },
        {
          fechaUltSalida: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        }] , [Op.not]: [{
            cantExistencia: 0 
        }
      ]
    },
    include: [{
      association: "extItem",
      as: "extItem",
      include: [{
        association: "item",
        as: "item",
        where: {
          tipo: [1, 3],
          indicadorVenta: 1,
          tipoInventario: {
            [Op.notIn]: [
              "IV140504  ",
              "IV143030  ",
              "IV141002  ",
              "IV143515  ",
              "IV143535  ",
              "IV145505  ",
            ],
          },
        },
      }],
      order: [["id", "ASC"]],
      where: {
        estado: 1
      }
    },'instalacion', 'bodega'],
  });

  return existencia;
}; */

module.exports = { find };
