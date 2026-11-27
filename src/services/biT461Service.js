
const { models } = require("../libs/sqlServer");
const { QueryTypes } = require("sequelize");

const find = async () => {
  const query = `
    WITH SumasMensuales AS (
      SELECT
        B.f_rowid_item_ext AS rowIdItemExt,
        B.f_bodega AS bodega,
        I.f120_referencia AS codigo,
        I.f120_descripcion AS descripcion,
        I.f120_id_unidad_inventario AS um,
        MONTH(B.f_fecha) AS mes,
        SUM(ISNULL(B.f_peso, 0)) AS pesoMensual

      FROM dbo.BI_T461_1 B

      INNER JOIN dbo.t121_mc_items_extensiones E
        ON B.f_rowid_item_ext = E.f121_rowid

      INNER JOIN dbo.t120_mc_items I
        ON E.f121_rowid_item = I.f120_rowid

      WHERE B.f_fecha >= '20260101'
        AND B.f_fecha < '20270101'

      GROUP BY
        B.f_rowid_item_ext,
        B.f_bodega,
        I.f120_referencia,
        I.f120_descripcion,
        I.f120_id_unidad_inventario,
        MONTH(B.f_fecha)
    ),

    Medianas AS (
      SELECT
        rowIdItemExt,
        codigo,
        descripcion,
        um,
        bodega,
        MAX(medianaAnual) AS medianaAnual

      FROM (
        SELECT *,
          PERCENTILE_CONT(0.5)
          WITHIN GROUP (ORDER BY pesoMensual)
          OVER (
            PARTITION BY rowIdItemExt, bodega
          ) AS medianaAnual

        FROM SumasMensuales
      ) AS Resultado

      GROUP BY
        rowIdItemExt,
        codigo,
        descripcion,
        um,
        bodega
    ),

    Existencias AS (
      SELECT
        E.f400_rowid_item_ext AS rowIdItemExt,
        B.f150_id AS bodega,
        SUM(ISNULL(E.f400_cant_existencia_1, 0)) AS cantExistencia,
        MAX(E.f400_fecha_ult_entrada) AS fechaUltEntreda,
        MAX(E.f400_fecha_ult_salida) AS fechaUltSalida

      FROM dbo.t400_cm_existencia E

      INNER JOIN dbo.t150_mc_bodegas B
        ON E.f400_rowid_bodega = B.f150_rowid

      GROUP BY
        E.f400_rowid_item_ext,
        B.f150_id
    )

    SELECT
      COALESCE(M.rowIdItemExt, E.rowIdItemExt) AS rowIdItemExt,

      COALESCE(M.codigo, I.f120_referencia) AS codigo,

      COALESCE(M.descripcion, I.f120_descripcion) AS descripcion,

      COALESCE(M.um, I.f120_id_unidad_inventario) AS um,

      COALESCE(M.bodega, E.bodega) AS bodega,

      BOD.f150_descripcion AS bodegaDescripcion,

      ISNULL(M.medianaAnual, 0) AS medianaAnual,

      ISNULL(E.cantExistencia, 0) AS cantExistencia,

      E.fechaUltEntreda,

      E.fechaUltSalida

    FROM Medianas M

    FULL OUTER JOIN Existencias E
      ON M.rowIdItemExt = E.rowIdItemExt
      AND M.bodega = E.bodega

    LEFT JOIN dbo.t121_mc_items_extensiones EXT
      ON EXT.f121_rowid = COALESCE(M.rowIdItemExt, E.rowIdItemExt)

    LEFT JOIN dbo.t120_mc_items I
      ON I.f120_rowid = EXT.f121_rowid_item

    LEFT JOIN dbo.t150_mc_bodegas BOD
      ON BOD.f150_id = COALESCE(M.bodega, E.bodega)

    ORDER BY
      COALESCE(M.bodega, E.bodega),
      COALESCE(M.codigo, I.f120_referencia);
  `;

  return await models.BiT461.sequelize.query(query, {
    type: QueryTypes.SELECT
  });
};

const findExistencias = async () => {
  const query = `
    SELECT
      E.f400_rowid_item_ext AS rowIdItemExt,
      B.f150_id AS bodega,
      SUM(ISNULL(E.f400_cant_existencia_1, 0)) AS cantExistencia,
      MAX(E.f400_fecha_ult_entrada) AS fechaUltEntreda,
      MAX(E.f400_fecha_ult_salida) AS fechaUltSalida

    FROM dbo.t400_cm_existencia E

    INNER JOIN dbo.t150_mc_bodegas B
      ON E.f400_rowid_bodega = B.f150_rowid

    GROUP BY
      E.f400_rowid_item_ext,
      B.f150_id;
  `;

  return await models.BiT461.sequelize.query(query, {
    type: QueryTypes.SELECT
  });
};

/* const find = async () => {

  const query = `
    WITH SumasMensuales AS (
      SELECT
        B.f_rowid_item_ext AS rowIdItemExt,
        B.f_bodega AS bodega,
        I.f120_referencia AS codigo,
        I.f120_descripcion AS descripcion,
        I.f120_id_unidad_inventario AS um,
        MONTH(B.f_fecha) AS mes,
        SUM(ISNULL(B.f_cant_inv, 0)) AS pesoMensual

      FROM dbo.BI_T461_1 B

      INNER JOIN dbo.t121_mc_items_extensiones E
        ON B.f_rowid_item_ext = E.f121_rowid

      INNER JOIN dbo.t120_mc_items I
        ON E.f121_rowid_item = I.f120_rowid

      WHERE B.f_fecha >= '20260101'
        AND B.f_fecha < '20270101'

      GROUP BY
        B.f_rowid_item_ext,
        B.f_bodega,
        I.f120_referencia,
        I.f120_descripcion,
        I.f120_id_unidad_inventario,
        MONTH(B.f_fecha)
    ),

    Resultado AS (
      SELECT
        *,
        PERCENTILE_CONT(0.5)
        WITHIN GROUP (ORDER BY pesoMensual)
        OVER (
          PARTITION BY rowIdItemExt, bodega
        ) AS medianaAnual

      FROM SumasMensuales
    )

    SELECT
      rowIdItemExt,
      codigo,
      descripcion,
      um,
      bodega,
      mes,
      pesoMensual,
      medianaAnual

    FROM Resultado

    ORDER BY
      bodega,
      codigo,
      mes;
  `;

  return await models.BiT461.sequelize.query(query, {
    type: QueryTypes.SELECT
  });
}; */

module.exports = { 
  find,
  findExistencias
};
