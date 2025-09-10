const issueTypeService = require("../services/issue_type_service");
const respons = require("../shared/tools/respons_handler");

let createIssueTypeTable = async (req, res) => {
    try {
        res.status(200).json(await issueTypeService.createIssueTypeTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getIssueTypeTableList = async (req, res) => {
    try {
        res.status(200).json(await issueTypeService.getIssueTypeTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editIssueTypeTable = async (req, res) => {
    try {
        res.status(200).json(await issueTypeService.editIssueTypeTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteIssueTypeTable = async (req, res) => {
    try {
        res.status(200).json(await issueTypeService.deleteIssueTypeTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getIssueTypeTableById = async (req, res) => {
    try {
        res.status(200).json(await issueTypeService.getIssueTypeTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createIssueTypeTable,
    getIssueTypeTableList,
    editIssueTypeTable,
    deleteIssueTypeTable,
    getIssueTypeTableById
};
