const issueHistoryService = require("../services/issue_history_service");
const respons = require("../shared/tools/respons_handler");

let createIssueHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await issueHistoryService.createIssueHistoryTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getIssueHistoryTableList = async (req, res) => {
    try {
        res.status(200).json(await issueHistoryService.getIssueHistoryTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editIssueHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await issueHistoryService.editIssueHistoryTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteIssueHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await issueHistoryService.deleteIssueHistoryTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getIssueHistoryTableById = async (req, res) => {
    try {
        res.status(200).json(await issueHistoryService.getIssueHistoryTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createIssueHistoryTable,
    getIssueHistoryTableList,
    editIssueHistoryTable,
    deleteIssueHistoryTable,
    getIssueHistoryTableById
};
