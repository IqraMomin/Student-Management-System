const express = require('express');
const app = express();
const db = require("./utils/db-connection");
const studentRoutes = require('./routes/studentRoutes');

const port = 3000;

app.use(express.json());

app.use("/students",studentRoutes);

app.listen(port,()=>{
    console.log("Server is Up and Running on port",port);
})