require("dotenv").config();
const express = require("express");
const app = express();
const pool = require("./db");
const jwt = require("jsonwebtoken");
const moment = require("moment");
const bcrypt = require("bcrypt");
var cors = require("cors");
const { json } = require("express");
//const multer = require("multer");
const route = require("./routing/route");
const listenPort = 6001
app.use(express.json());
app.use(cors());

app.use(route);

app.listen(listenPort, () => {
  console.log(`Server is listerning on port ${listenPort}`)
});

module.exports = app;
