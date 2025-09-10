const model = require("../model/employee_model");

let createEmployeeTable = async (req) => {
    try {
        return await model.create(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getEmployeeTableList = async (req) => {
    try {
        return await model.list(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let editEmployeeTable = async (req) => {
    try {
        return await model.edit(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let deleteEmployeeTable = async (req) => {
    try {
        return await model.del(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getEmployeeTableById = async (req) => {
    try {
        return await model.view(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getEmployeeDropdown = async (req) => {
    try {
        return await model.dropdown(req);
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = {
    getEmployeeTableList,
    getEmployeeTableById,
    createEmployeeTable,
    editEmployeeTable,
    deleteEmployeeTable,
    getEmployeeDropdown
};
