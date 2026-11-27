const express = require("express");
const cors = require("cors");
const routerApi = require("./v1/routes");
const { config } = require("./config/config");
const iniciarInventarioJob = require("../src/jobs/inventarioJob");

const { port, host } = config;

const app = express();

app.use(express.json());
app.use(cors())
//app.use(cors(corsOptions));

routerApi(app)

app.listen(port, host, async () => {
  console.log(`Server on http://${host}:${port}`);

  // Iniciar caché y programación diaria del inventario
  try {
    await iniciarInventarioJob();
    console.log("Servicio de caché de inventario iniciado.");
  } catch (error) {
    console.error("Error iniciando servicio de inventario:", error);
  }
});
