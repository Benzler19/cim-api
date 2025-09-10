const express = require("express");
const router = express.Router();
const controller = require("../../controller/address_controller");

router.post("/getAddressTableList",controller.getAddressTableList);
router.post("/getAddressTableById",controller.getAddressTableById);
router.post("/createAddressTable",controller.createAddressTable);
router.post("/editAddressTable", controller.editAddressTable);
router.post("/deleteAddressTable",controller.deleteAddressTable);
router.post("/getAddressDropdown",controller.getAddressDropdown);

module.exports = router;
