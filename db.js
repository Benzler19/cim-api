const moment = require("moment")
const Pool = require("pg").Pool
const databaseName = "cim_dev" 
const pool = new Pool({
  user: "tadev",
  password: "admindev",
  database:databaseName,
  host: "183.88.214.11",
  port: 5432,
});
//db connect
pool.connect(function (err) {
  if (err) {
    console.log(err)
  } else {
    console.log(`Database Connected Successfully To ${databaseName} \nPaoVisa API is Starting ... ${moment().format()}`)
  }
})

module.exports = pool
