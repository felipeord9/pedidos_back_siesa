const { DataTypes, Model } = require("sequelize");

const BI_T461_TABLE = "BI_T461_1";

const BiT461Schema = {
  co: {
    type: DataTypes.STRING,
    field: "f_co",
  },
  idTipoDocto: {
    type: DataTypes.STRING,
    field: "f_id_tipo_docto",
  },
  nroDocto: {
    type: DataTypes.STRING,
    primaryKey: true,
    field: "f_nrodocto",
  },
  periodo: {
    type: DataTypes.STRING,
    field: "f_periodo",
  },
  fecha: {
    type: DataTypes.DATEONLY,
    field: "f_fecha",
  },
  bodega: {
    type: DataTypes.STRING,
    field: "f_bodega",
  },
  refItem: {
    type: DataTypes.STRING,
    field: "f_ref_item",
  },
  rowIdItemExt: {
    type: DataTypes.INTEGER,
    field: "f_rowid_item_ext",
  },
  umInv: {
    type: DataTypes.STRING,
    field: "f_um_inv",
  },
  cantInv: {
    type: DataTypes.FLOAT,
    field: "f_cant_inv",
  },
  peso: {
    type: DataTypes.FLOAT,
    field: "f_peso",
  },
  factorPeso: {
    type: DataTypes.FLOAT,
    field: "f_factor_peso",
  },
};


class BiT461 extends Model {
  static associate(models) {
    this.belongsTo(models.ExtensionItem, {
      foreignKey: "rowIdItemExt",
      as: "extItem",
    });
    this.belongsTo(models.Bodega, {
      foreignKey: "bodega",
      as: "bod",
      targetKey: 'rowId'
    });
  }
  static config(sequelize) {
    return {
      sequelize,
      tableName: BI_T461_TABLE,
      modelName: "BiT461",
      timestamps: false,
      freezeTableName: true
    };
  }
}

module.exports = {
  BI_T461_TABLE,
  BiT461Schema,
  BiT461
};
