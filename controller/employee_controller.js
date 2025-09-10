const employeeService = require("../services/employee_service");
const respons = require("../shared/tools/respons_handler");

let createEmployeeTable = async (req, res) => {
    try {
        res.status(200).json(await employeeService.createEmployeeTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getEmployeeTableList = async (req, res) => {
    try {
        res.status(200).json(await employeeService.getEmployeeTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editEmployeeTable = async (req, res) => {
    try {
        res.status(200).json(await employeeService.editEmployeeTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteEmployeeTable = async (req, res) => {
    try {
        res.status(200).json(await employeeService.deleteEmployeeTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getEmployeeTableById = async (req, res) => {
    try {
        res.status(200).json(await employeeService.getEmployeeTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getEmployeeDropdown = async (req, res) => {
    try {
        res.status(200).json(await employeeService.getEmployeeDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createEmployeeTable,
    getEmployeeTableList,
    editEmployeeTable,
    deleteEmployeeTable,
    getEmployeeTableById,
    getEmployeeDropdown
};
