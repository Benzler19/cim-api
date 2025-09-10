const model = require("../model/province_model")

let getprovinceDropdown = async (req) => {
  try {
    return await model.dropdown(req)
  } catch (e) {
    throw new Error(e.message)
  }
}

module.exports = {
  getprovinceDropdown,
}
