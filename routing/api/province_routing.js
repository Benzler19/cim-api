const express = require("express");
const router = express.Router();
const controller = require("../../controller/province_controller");

router.post(
    "/getProvinceDropDown",
    controller.getProvinceDropDown
);


module.exports = router;
