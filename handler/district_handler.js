const mTools = require("../shared/tools/tools");

let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vm_district_table_dropdown" 
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlDropdownByProvince = (req) => {
  try {
    return "SELECT * FROM vm_district_table_dropdown WHERE province_id = $1" 
  } catch (e) {
    throw new Error(e.message);
  }
};

let getDistrictkoratDropdown = (req) => {
  try {
    return "SELECT * FROM vm_district_by_korat_id" 
  } catch (e) {
    throw new Error(e.message);
  }
};


let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["id"];
      let label = getLabel(model);
      let province_id = model["province_id"];
      let rowData = model;
      let dropdownModel = {
        value: value,
        label: label,
        province_id:province_id,
        rowData: rowData,
      };
      optionList.push(dropdownModel);
    });
    return optionList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getLabel = (model) => {
  try {
    return model["name_th"];
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  toDropdown,
  getSqlDropdown,
  getSqlDropdownByProvince,
  getDistrictkoratDropdown
};
