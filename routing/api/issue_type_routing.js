const express = require("express");
const router = express.Router();
const controller = require("../../controller/issue_type_controller");

router.post(
    "/getIssueTypeTableList",
    controller.getIssueTypeTableList
);
router.post(
    "/getIssueTypeTableById",
    controller.getIssueTypeTableById
);
router.post(
    "/createIssueTypeTable",
    controller.createIssueTypeTable
);
router.post("/editIssueTypeTable", controller.editIssueTypeTable);
router.post(
    "/deleteIssueTypeTable",
    controller.deleteIssueTypeTable
);

module.exports = router;
