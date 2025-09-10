const deviceService = require("../services/device_history_service");
const respons = require("../shared/tools/respons_handler");

let createDeviceHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.createDeviceHistoryTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getDeviceHistoryTableList = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceHistoryTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editDeviceHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.editDeviceHistoryTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteDeviceHistoryTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.deleteDeviceHistoryTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getDeviceHistoryTableById = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceHistoryTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getDeviceHistoryLimits = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceHistoryLimits(req));
    } catch (error) {
        respons.getErrorView(error.message);
    }
}

module.exports = {
    createDeviceHistoryTable,
    getDeviceHistoryTableList,
    editDeviceHistoryTable,
    deleteDeviceHistoryTable,
    getDeviceHistoryTableById,
    getDeviceHistoryLimits
};
