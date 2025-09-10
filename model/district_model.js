const pool = require("../db")
const handler = require("../handler/district_handler")

let dropdown = async (req) => {
    try {
        let result = await pool.query(handler.getSqlDropdown(req));
        return handler.toDropdown(result.rows);
    } catch (e) {
        throw new Error(e.message);
    }
};

let dropdownByProvince = async (req) => {
  try {
    const key = req.body.primaryKey
    const result = await pool.query(handler.getSqlDropdownByProvince(), [key])
    return handler.toDropdown(result.rows);
  } catch (e) {
    throw new Error(e.message)
  }
}

let getDistrictkoratDropdown = async (req) => {
  try {
    // const key = req.body.primaryKey
    const result = await pool.query(handler.getDistrictkoratDropdown())
    return handler.toDropdown(result.rows);
  } catch (e) {
    throw new Error(e.message)
  }
}

module.exports = { dropdown,dropdownByProvince,getDistrictkoratDropdown }
