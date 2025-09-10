const express = require("express");
const router = express.Router();
const controller = require("../../controller/site_controller");

router.post("/getSiteTableList",controller.getSiteTableList);
router.post("/getSiteTableById",controller.getSiteTableById);
router.post("/createSiteTable",controller.createSiteTable);
router.post("/editSiteTable", controller.editSiteTable);
router.post("/deleteSiteTable",controller.deleteSiteTable);
router.post("/getSiteDropdown",controller.getSiteDropdown);

module.exports = router;
