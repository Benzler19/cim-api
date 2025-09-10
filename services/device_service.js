const model = require("../model/device_model");

let createDeviceTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editDeviceTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteDeviceTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getDeviceDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let updateSomeOne = async (req) => {
    try {
        return await model.addUpdateDevice(req);
    } catch (error) {
        throw new Error(error.message);
    }
}

let findOne = async (req) => {
    try {
        return await model.findOne(req);
    } catch (error) {
        throw new Error(error.message);
    }
}

let fakedelete = async (req) => {
    try {
        return await model.fakedelete(req);
    } catch (error) {
        throw new Error(error.message);
    }
}

let getSqlViewbydistrick = async (req) => {
    try {
        return await model.Viewbydistrick(req);
    } catch (e) {
        throw new Error(e.message);
    }
};


module.exports = {
    getDeviceTableList,
    getDeviceTableById,
    createDeviceTable,
    editDeviceTable,
    deleteDeviceTable,
    getDeviceDropdown,
    findOne,
    updateSomeOne,
    fakedelete,
    getSqlViewbydistrick
};
