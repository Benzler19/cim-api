const express = require("express");
const router = express.Router();
const controller = require("../../controller/sub_district_controller");

router.post(
    "/getSubDistrictDropDown",
    controller.getSubDistrictDropdown
);

router.post(
    "/getSubDistrictDropdownByDistrict",
    controller.getSubDistrictDropdownByDistrict
);

router.post(
    "/getDropdownZipCode",
    controller.getDropdownZipCode
);


module.exports = router;
