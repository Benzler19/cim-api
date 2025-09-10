const pool = require("../db");
const handler = require("../handler/device_history_handler");

let create = async (req) => {
    try {
        let result = await pool.query(
            handler.getSqlCreate(req),
            handler.getValuesCreate(req)
        );
        return result.rows[0];
    } catch (e) {
        throw new Error(e.message);
    }
};

let list = async (req) => {
    try {
        let result = await pool.query(handler.getSqlList(req));
        return result.rows;
    } catch (e) {
        throw new Error(e.message);
    }
};

let edit = async (req) => {
    try {
        const result = await pool.query(
            handler.getSqlEdit(req),
            handler.getValuesEdit(req)
        );
        return result.rows[0];
    } catch (e) {
        throw new Error(e.message);
    }
};

let del = async (req) => {
    try {
        const result = await pool.query(
            handler.getSqlDelete(),
            handler.getValuesDelete(req)
        );
        return result.rows[0];
    } catch (e) {
        throw new Error(e.message);
    }
};

let view = async (req) => {
    try {
        const key = req.body.primaryKey;
        const result = await pool.query(handler.getSqlView(), [key]);
        return result.rows[0];
    } catch (e) {
        throw new Error(e.message);
    }
};

let dropdown = async (req) => {
    try {
        let result = await pool.query(handler.getSqlDropdown(req));
        return handler.toDropdown(result.rows);
    } catch (e) {
        throw new Error(e.message);
    }
};

let getbylimits = async (req) => {
    try {
        let result = await pool.query(handler.getLimits(req));
        return result.rows;
    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = { list, create, edit, view, del, dropdown, getbylimits };
