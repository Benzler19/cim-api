const deviceService = require("../services/device_service");
const respons = require("../shared/tools/respons_handler");

let createDeviceTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.createDeviceTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getDeviceTableList = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editDeviceTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.editDeviceTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteDeviceTable = async (req, res) => {
    try {
        res.status(200).json(await deviceService.deleteDeviceTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getDeviceTableById = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getdevice = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getDeviceTableList(req));
    } catch (error) {
        respons.getErrorView(error.message, req, res);
    }
}

let updateSomOne = async (req, res) => {
    try {
        res.status(200).send(await deviceService.updateSomeOne(req));
    } catch (error) {
        respons.getErrorView(error.message, req, res);
    }
}

let findOne = async (req, res) => {
    try {
        res.status(200).json(await deviceService.findOne(req));
    } catch (error) {
        respons.getErrorView(error.message, req, res);
    }
}

let fakedelete = async (req, res) => {
    try {
        res.status(200).json(await deviceService.fakedelete(req));
    } catch (error) {
        respons.getErrorView(error.message, req, res);
    }
}

let getSqlViewbydistrick = async (req, res) => {
    try {
        res.status(200).json(await deviceService.getSqlViewbydistrick(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createDeviceTable,
    getDeviceTableList,
    editDeviceTable,
    deleteDeviceTable,
    getDeviceTableById,
    getdevice,
    findOne,
    updateSomOne,
    fakedelete,
    getSqlViewbydistrick
};
