const express = require("express");
const router = express.Router();
const controller = require("../../controller/issue_history_controller");

router.post(
    "/getIssueHistoryTableList",
    controller.getIssueHistoryTableList
);
router.post(
    "/getIssueHistoryTableById",
    controller.getIssueHistoryTableById
);
router.post(
    "/createIssueHistoryTable",
    controller.createIssueHistoryTable
);
router.post("/editIssueHistoryTable", controller.editIssueHistoryTable);
router.post(
    "/deleteIssueHistoryTable",
    controller.deleteIssueHistoryTable
);

module.exports = router;
