const express = require("express");
const router = express.Router();
const controller = require("../../controller/district_controller");

router.post(
    "/getDistrictDropDown",
    controller.getDistrictDropDown
);

router.post(
    "/getDistrictDropdownByProvince",
    controller.getDistrictDropdownByProvince
);

router.post(
    "/getDistrictkoratDropdown",
    controller.getDistrictkoratDropdown
);



module.exports = router;
