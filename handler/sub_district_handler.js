const mTools = require("../shared/tools/tools");

let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vm_sub_district_table_dropdown " 
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlDropdownByDistrict = (req) => {
  try {
    return "SELECT * FROM vm_sub_district_table_dropdown WHERE district_id = $1" 
  } catch (e) {
    throw new Error(e.message);
  }
};

let getSqlDropdownZipCode = (req) => {
  try {
    return "SELECT * FROM vm_sub_district_table_dropdown WHERE id = $1" 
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
      let district_id = model["district_id"];
      let rowData = model;
      let dropdownModel = {
        value: value,
        label: label,
        district_id:district_id,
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
  getSqlDropdownZipCode,
  getSqlDropdownByDistrict
};
