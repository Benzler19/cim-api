const pool = require("../db");
const handler = require("../handler/sub_district_handler");

let dropdown = async (req) => {
  try {
    // const key = req.body.primaryKey
    const result = await pool.query(handler.getSqlDropdown())
    return handler.toDropdown(result.rows);
  } catch (e) {
    throw new Error(e.message)
  }
}

let dropdownByDistrict = async (req) => {
  try {
    const key = req.body.primaryKey
    const result = await pool.query(handler.getSqlDropdownByDistrict(), [key])
    return handler.toDropdown(result.rows);
  } catch (e) {
    throw new Error(e.message)
  }
}

let dropDownZipCode = async (req) => {

  try {
    const key = req.body.primaryKey
    const result = await pool.query(handler.getSqlDropdownZipCode(), [key])
    return result.rows[0];
  } catch (e) {
    throw new Error(e.message)
  }
};

module.exports = {dropdown,dropDownZipCode,dropdownByDistrict};
