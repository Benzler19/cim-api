const model = require("../model/sub_district_model")

let getSubDistrictDropdown = async (req) => {
  try {
    return await model.dropdown(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getSubDistrictDropdownByDistrict = async (req) => {
  try {
    return await model.dropdownByDistrict(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getDropdownZipCode = async (req) => {
  try {
    return await model.dropDownZipCode(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

module.exports = {
  getSubDistrictDropdown,getDropdownZipCode,getSubDistrictDropdownByDistrict
}
