const districtDistrict = require("../services/district_service");
const respons = require("../shared/tools/respons_handler");

let getDistrictDropDown = async (req, res) => {
    try {
      res.status(200).json(await districtDistrict.getDistrictDropdown(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };
  let getDistrictDropdownByProvince = async (req, res) => {
    try {
      res.status(200).json(await districtDistrict.getDistrictDropdownByProvince(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  };
  
  let getDistrictkoratDropdown = async (req, res) => {
    try {
      res.status(200).json(await districtDistrict.getDistrictkoratDropdown(req));
    } catch (e) {
      respons.getErrorView(e.message, req, res);
    }
  }; 


module.exports = {
    getDistrictDropDown,
    getDistrictDropdownByProvince,
    getDistrictkoratDropdown
};
