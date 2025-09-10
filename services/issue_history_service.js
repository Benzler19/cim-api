const model = require("../model/issue_history_model");

let createIssueHistoryTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getIssueHistoryTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editIssueHistoryTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteIssueHistoryTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getIssueHistoryTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getIssueHistorydown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    getIssueHistoryTableList,
    getIssueHistoryTableById,
    createIssueHistoryTable,
    editIssueHistoryTable,
    deleteIssueHistoryTable,
    getIssueHistorydown
};
