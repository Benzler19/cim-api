const positionService = require("../services/position_service");
const respons = require("../shared/tools/respons_handler");

let createPositionTable = async (req, res) => {
    console.log('req.body', req.body)
    try {
        res.status(200).json(await positionService.createPositionTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getPositionTableList = async (req, res) => {
    try {
        res.status(200).json(await positionService.getPositionTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editPositionTable = async (req, res) => {
    try {
        res.status(200).json(await positionService.editPositionTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deletePositionTable = async (req, res) => {
    try {
        res.status(200).json(await positionService.deletePositionTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getPositionTableById = async (req, res) => {
    try {
        res.status(200).json(await positionService.getPositionTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getPositionDropdown = async (req, res) => {
    try {
        res.status(200).json(await positionService.getPositionDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createPositionTable,
    getPositionTableList,
    editPositionTable,
    deletePositionTable,
    getPositionTableById,
    getPositionDropdown
};
