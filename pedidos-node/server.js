const app = require("./app");

const puerto = process.env.PORT ?? 3000;

app.listen(puerto, "127.0.0.1", (error) => {
  if (error) throw error;
  console.log("API de pedidos en http://localhost:" + puerto);
  console.log("Entorno: " + process.env.NODE_ENV);
});
