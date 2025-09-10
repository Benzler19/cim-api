const express = require("express");
const router = express.Router();
const controller = require("../../controller/device_controller");

router.post(
    "/getDeviceTableList",
    controller.getDeviceTableList
);
router.post(
    "/getDeviceTableById",
    controller.getDeviceTableById
);
router.post(
    "/createDeviceTable",
    controller.createDeviceTable
);
router.post(
    "/editDeviceTable", 
    controller.editDeviceTable
);
router.post(
    "/deleteDeviceTable",
    controller.deleteDeviceTable
);
router.get(
    "/getViewbydistrick",
    controller.getSqlViewbydistrick
);
router.get('/device', controller.getdevice);
router.get('/device/:id', controller.findOne);
router.put('/device/:id', controller.updateSomOne);
router.delete('/device/:id', controller.fakedelete);

router.get('/device', controller.getdevice);
router.get('/device/:id', controller.findOne);
router.put('/device/:id', controller.updateSomOne);
router.delete('/device/:id', controller.fakedelete);

module.exports = router;
