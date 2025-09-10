const provinceService = require("../services/province_service");
const respons = require("../shared/tools/respons_handler");

let getProvinceDropDown = async (req, res) => {
    try {
      res.status(200).json(await provinceService.getprovinceDropdown(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };

module.exports = {
    getProvinceDropDown
};
