const companyService = require("../services/company_service");
const respons = require("../shared/tools/respons_handler");

let createCompanyTable = async (req, res) => {
    try {
        res.status(200).json(await companyService.createCompanyTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getCompanyTableList = async (req, res) => {
    try {
        res.status(200).json(await companyService.getCompanyTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editCompanyTable = async (req, res) => {
    try {
        res.status(200).json(await companyService.editCompanyTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteCompanyTable = async (req, res) => {
    try {
        res.status(200).json(await companyService.deleteCompanyTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getCompanyTableById = async (req, res) => {
    try {
        res.status(200).json(await companyService.getCompanyTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getCompanyDropdown = async (req, res) => {
    try {
        res.status(200).json(await companyService.getCompanyDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createCompanyTable,
    getCompanyTableList,
    editCompanyTable,
    deleteCompanyTable,
    getCompanyTableById,
    getCompanyDropdown
};
