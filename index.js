const express = require("express");
const app = express();
const PORT = 3000;
const apiRoute = require("./Routes/api");
const path = require("path");

app.use("/", express.static(path.join(__dirname, "public")));

app.use("/api", apiRoute);

app.get("/", (req, res) =>{
    res.send("Servidor Online");
});

app.get("/teste", (req, res) =>{
    res.send("Servidor-teste");
});

app.listen(PORT, () =>{
    console.log("Servidor Rodando.");
});
 