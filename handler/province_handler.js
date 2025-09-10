const mTools = require("../shared/tools/tools");

let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vm_province_table_dropdown" 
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
      let rowData = model;
      let dropdownModel = {
        value: value,
        label: label,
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
    return model["name"];
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  toDropdown,
  getSqlDropdown
};
