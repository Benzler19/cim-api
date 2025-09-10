const model = require("../model/device_history_model");

let createDeviceHistoryTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceHistoryTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editDeviceHistoryTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteDeviceHistoryTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceHistoryTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceHistoryDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceHistoryLimits = async (req) => {
    try {
        return await model.getbylimits(req);
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = {
    getDeviceHistoryTableList,
    getDeviceHistoryTableById,
    createDeviceHistoryTable,
    editDeviceHistoryTable,
    deleteDeviceHistoryTable,
    getDeviceHistoryDropdown,
    getDeviceHistoryLimits
};
