const model = require("../model/district_model")

let getDistrictDropdown = async (req) => {
  try {
    return await model.dropdown(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getDistrictDropdownByProvince = async (req) => {
  try {
    return await model.dropdownByProvince(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

let getDistrictkoratDropdown = async (req) => {
  try {
    return await model.getDistrictkoratDropdown(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

module.exports = {
getDistrictDropdown,
getDistrictDropdownByProvince,
getDistrictkoratDropdown
}
