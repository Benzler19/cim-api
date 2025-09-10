const siteService = require("../services/site_service");
const respons = require("../shared/tools/respons_handler");

let createSiteTable = async (req, res) => {
    try {
        res.status(200).json(await siteService.createSiteTable(req));
    } catch (e) {
        respons.getErrorCreate(e.message, req, res);
    }
};

let getSiteTableList = async (req, res) => {
    try {
        res.status(200).json(await siteService.getSiteTableList(req, res));
    } catch (e) {
        respons.getErrorList(e.message, req, res);
    }
};

let editSiteTable = async (req, res) => {
    try {
        res.status(200).json(await siteService.editSiteTable(req));
    } catch (e) {
        respons.getErrorEdit(e.message, req, res);
    }
};

let deleteSiteTable = async (req, res) => {
    try {
        res.status(200).json(await siteService.deleteSiteTable(req));
    } catch (e) {
        respons.getErrorDelete(e.message, req, res);
    }
};

let getSiteTableById = async (req, res) => {
    try {
        res.status(200).json(await siteService.getSiteTableById(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

let getSiteDropdown = async (req, res) => {
    try {
        res.status(200).json(await siteService.getSiteDropdown(req));
    } catch (e) {
        respons.getErrorView(e.message, req, res);
    }
};

module.exports = {
    createSiteTable,
    getSiteTableList,
    editSiteTable,
    deleteSiteTable,
    getSiteTableById,
    getSiteDropdown
};
