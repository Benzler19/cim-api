const express = require("express")
const jwt = require("jsonwebtoken")

const route = express()

//#region Require Section
const authen_router = require("./api/authen_route")
const user_router = require("./api/user_routing")
const device_router = require("./api/device_routing")
const device_history_router = require("./api/device_history_routing")
const issue_type_router = require("./api/issue_type_routing")
const issue_history_router = require("./api/issue_history_routing")
const province_router = require("./api/province_routing")
const district_router = require("./api/district_routing")
const sub_district_router = require("./api/sub_district_routing")
const role_router = require("./api/role_routing")
const company_router = require("./api/company_routing")
const employee_router = require("./api/employee_routing")
const department_router = require("./api/department_routing")
const position_router = require("./api/position_routing")
const address_router = require("./api/address_routing")
const site_router = require("./api/site_routing")

//#endregion

//#region use
route.use("/api/auth", authen_router)
route.use("/api/User", user_router)
route.use("/api/deviceTable",authenticateToken, device_router)
route.use("/api/deviceHistoryTable",authenticateToken, device_history_router)
route.use("/api/issueTypeTable",authenticateToken, issue_type_router)
route.use("/api/issueHistoryTable",authenticateToken, issue_history_router)
route.use("/api/provinceTable", province_router)
route.use("/api/districtTable", district_router)
route.use("/api/subDistrictTable", sub_district_router)
route.use("/api/roleTable", role_router)
route.use("/api/companyTable", company_router)
route.use("/api/employeeTable", employee_router)
route.use("/api/departmentTable", department_router)
route.use("/api/positionTable", position_router)
route.use("/api/addressTable", address_router)
route.use("/api/siteTable", site_router)



//#endregion

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"]
  if (authHeader == null) {
    throw new Error()
  }
  const token = authHeader.split(" ")[0]

  if (token == null) return res.sendStatus(401)
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      console.error("Token verification error:", err);
      return res.sendStatus(403)
    }
    req.user = user
    next()
  })
}

module.exports = route
console.log("route is running")
