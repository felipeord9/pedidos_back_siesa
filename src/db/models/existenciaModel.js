const { DataTypes, Model } = require("sequelize");

const EXISTENCIA_TABLE = "t400_cm_existencia";

const ExistenciaSchema = {
  idItemExt:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    field: "f400_rowid_item_ext",
  },
  rowIdBodega: {
    type: DataTypes.INTEGER,
    field: "f400_rowid_bodega",
  },
  cantExistencia: {
    type: DataTypes.FLOAT,
    field: "f400_cant_existencia_1", 
  },
  fechaUltEntreda:{
    type: DataTypes.DATEONLY,
    field: "f400_fecha_ult_entrada",  
  },
  fechaUltSalida:{
    type: DataTypes.DATEONLY,
    field: "f400_fecha_ult_salida", 
  },
};

class Existencia extends Model {
  static associate(models) {
    this.belongsTo(models.ExtensionItem, {
      foreignKey: "idItemExt",
      as: "extItem",
      targetKey: 'id'
    });
    this.belongsTo(models.Bodega, {
      foreignKey: "rowIdBodega",
      as: "bodega",
    });
  }
  static config(sequelize) {
    return {
      sequelize,
      tableName: EXISTENCIA_TABLE,
      modelName: "Existencia",
      timestamps: false,
    };
  }
}

module.exports = {
  Existencia,
  ExistenciaSchema,
  EXISTENCIA_TABLE,
};
