const express = require("express");
const router = express.Router();
const controller = require("../../controller/device_history_controller");

router.post(
    "/getDeviceHistoryTableList",
    controller.getDeviceHistoryTableList
);
router.post(
    "/getDeviceHistoryTableById",
    controller.getDeviceHistoryTableById
);
router.post(
    "/createDeviceHistoryTable",
    controller.createDeviceHistoryTable
);
router.post("/editDeviceHistoryTable", controller.editDeviceHistoryTable);
router.post(
    "/deleteDeviceHistoryTable",
    controller.deleteDeviceHistoryTable
);

router.get('/:id/:limits', controller.getDeviceHistoryLimits);

module.exports = router;
