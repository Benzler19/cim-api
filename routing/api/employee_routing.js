const express = require("express");
const router = express.Router();
const controller = require("../../controller/employee_controller");

router.post("/getEmployeeTableList",controller.getEmployeeTableList);
router.post("/getEmployeeTableById",controller.getEmployeeTableById);
router.post("/createEmployeeTable",controller.createEmployeeTable);
router.post("/editEmployeeTable", controller.editEmployeeTable);
router.post("/deleteEmployeeTable",controller.deleteEmployeeTable);
router.post("/getEmployeeDropdown",controller.getEmployeeDropdown);

module.exports = router;
