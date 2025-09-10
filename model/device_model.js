const pool = require("../db");
const handler = require("../handler/device_handler");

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

let addUpdateDevice = async (req) => {
    try {
        let result = await pool.query(handler.addUpdateDevice(req));
        return result.rows[0];
    } catch (error) {
        throw new Error(error.message);
    }
}

let findOne = async (req) => {
    try {
        let result = await pool.query(handler.findOne(req));
        return result.rows[0];
    } catch (error) {
        throw new Error(error.message);
    }
}

let fakedelete = async (req) => {
    try {
        let result = await pool.query(handler.updateType(req));
        return result.rows[0];
    } catch (error) {
        throw new Error(error.message);
    }
}

let Viewbydistrick = async (req) => {
    try {
        let result = await pool.query(handler.getSqlViewbydistrick(req));
        return result.rows;
    } catch (e) {
        throw new Error(e.message);
    }
};

module.exports = { list, create, edit, view, del, dropdown, addUpdateDevice, findOne, fakedelete ,Viewbydistrick };
 
