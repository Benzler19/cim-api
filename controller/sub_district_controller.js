const subDistrictService = require("../services/sub_district_service");
const respons = require("../shared/tools/respons_handler");

let getSubDistrictDropdown = async (req, res) => {
    try {
      res.status(200).json(await subDistrictService.getSubDistrictDropdown(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };

  let getDropdownZipCode = async (req, res) => {
    try {
      res.status(200).json(await subDistrictService.getDropdownZipCode(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };

  let getSubDistrictDropdownByDistrict = async (req, res) => {
    try {
      res.status(200).json(await subDistrictService.getSubDistrictDropdownByDistrict(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };
  

module.exports = {
  getSubDistrictDropdown,getDropdownZipCode,getSubDistrictDropdownByDistrict
};
