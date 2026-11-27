const { Cliente, ClienteSchema } = require("./clienteModel");
const { Tercero, TerceroSchema } = require("./terceroModel");
const { Item, ItemSchema } = require("./itemModel");
const { ExtensionItem, ExtensionItemSchema } = require("./extensionItemModel");
const { Vendedor, VendedorSchema } = require("./vendedorModel");
const { Contacto, ContactoSchema } = require("./contactoModel");
const { Agencia, AgenciaSchema } = require("./agenciaModel");
const { InstalacionItem, InstalacionItemSchema } = require("./margenModel");
const { BodegaItem, BodegaItemSchema } = require("./bodegaModel");
const { Instalacion, InstalacionSchema } = require("./instalacionModel");
const { PrecioItem, PrecioSchema } = require("./preciosModel");
const { ListaPrecioCo, ListaPrecioCoSchema } = require("./listaPrecioCoModel");
const { ListaPrecio, ListaPrecioSchema } = require("./listaPrecioModel");
const { CriterioItem, CriterioItemSchema } = require("./criterioItemModel");
const { Existencia, ExistenciaSchema } = require("./existenciaModel");
const { MovtoInvent, MovtoInventSchema } = require("./movInventModel");
const { DoctoContable, DoctoContableSchema } = require("./doContableModel");
const { BiT461, BiT461Schema } = require("./biT461Model");

function setupModels(sequelize) {
  Contacto.init(ContactoSchema, Contacto.config(sequelize));
  Agencia.init(AgenciaSchema, Agencia.config(sequelize))
  Cliente.init(ClienteSchema, Cliente.config(sequelize));
  Tercero.init(TerceroSchema, Tercero.config(sequelize));
  Item.init(ItemSchema, Item.config(sequelize));
  ExtensionItem.init(ExtensionItemSchema, ExtensionItem.config(sequelize));
  Vendedor.init(VendedorSchema, Vendedor.config(sequelize));
  InstalacionItem.init(InstalacionItemSchema, InstalacionItem.config(sequelize));
  BodegaItem.init(BodegaItemSchema, BodegaItem.config(sequelize));
  Instalacion.init(InstalacionSchema, Instalacion.config(sequelize));
  PrecioItem.init(PrecioSchema, PrecioItem.config(sequelize));
  ListaPrecioCo.init(ListaPrecioCoSchema, ListaPrecioCo.config(sequelize));
  ListaPrecio.init(ListaPrecioSchema, ListaPrecio.config(sequelize));
  CriterioItem.init(CriterioItemSchema, CriterioItem.config(sequelize));
  Existencia.init(ExistenciaSchema, Existencia.config(sequelize));
  MovtoInvent.init(MovtoInventSchema, MovtoInvent.config(sequelize));
  DoctoContable.init(DoctoContableSchema, DoctoContable.config(sequelize));
  BiT461.init(BiT461Schema, BiT461.config(sequelize));

  Contacto.associate(sequelize.models);
  Agencia.associate(sequelize.models)
  Tercero.associate(sequelize.models);
  Cliente.associate(sequelize.models);
  ExtensionItem.associate(sequelize.models);
  Item.associate(sequelize.models);
  Vendedor.associate(sequelize.models);
  InstalacionItem.associate(sequelize.models);
  BodegaItem.associate(sequelize.models);
  Instalacion.associate(sequelize.models);
  PrecioItem.associate(sequelize.models);
  ListaPrecioCo.associate(sequelize.models);
  ListaPrecio.associate(sequelize.models);
  CriterioItem.associate(sequelize.models);
  Existencia.associate(sequelize.models);
  MovtoInvent.associate(sequelize.models);
  DoctoContable.associate(sequelize.models);
  BiT461.associate(sequelize.models);
  
}

module.exports = setupModels;
