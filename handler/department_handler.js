const mTools = require("../shared/tools/tools");

let getIndexCreate = (req) => {
    try {
        var data = toCreateModel(req);
        let indexList = [];
        Object.keys(data).forEach((key, index) => {
            indexList.push("$" + (index + 1));
        });
        return indexList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getIndexEdit = (req) => {
    try {
        var data = toEditModel(req);
        let indexList = [];
        Object.keys(data).forEach((key, index) => {
            indexList.push("$" + (index + 1));
        });
        return indexList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysCreate = (req) => {
    try {
        let keyList = [];       
        keyList.push("department_name");
        keyList.push("employee_head_uuid");
        keyList.push("department_code");
        keyList.push("bureaus_table_uuid");   
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("department_table_uuid");
        keyList.push("department_name");
        keyList.push("employee_head_uuid");
        keyList.push("department_code");
        keyList.push("bureaus_table_uuid");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlCreate = (req) => {
    try {
        const keys = getKeysCreate(req);
        const index = getIndexCreate(req);
        return (
            "INSERT INTO department_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE department_table SET  is_active  =  $1  WHERE department_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE department_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE department_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_department_table_list"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_department_table_item WHERE department_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.department_name);
        valuelist.push(data.employee_head_uuid);
        valuelist.push(data.department_code);
        valuelist.push(data.bureaus_table_uuid);
        return valuelist;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesDelete = (req) => {
    try {
        const key = req.body.primaryKey;
        let valuelist = [];
        valuelist.push(false);
        valuelist.push(key);
        return valuelist;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesEdit = (model) => {
    try {
        var data = toEditModel(model);
        let valuelist = [];
        valuelist.push(data.department_table_uuid);
        valuelist.push(data.department_name);
        valuelist.push(data.employee_head_uuid);
        valuelist.push(data.department_code);
        valuelist.push(data.bureaus_table_uuid);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.department_name = req.body["department_name"];
        model.employee_head_uuid = req.body["employee_head_uuid"];
        model.department_code = req.body["department_code"];
        model.bureaus_table_uuid = req.body["bureaus_table_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.department_table_uuid = req.body["department_table_uuid"];
        model.department_name = req.body["department_name"];
        model.employee_head_uuid = req.body["employee_head_uuid"];
        model.department_code = req.body["department_code"];
        model.bureaus_table_uuid = req.body["bureaus_table_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vm_department_table_dropdown" 
    } catch (e) {
      throw new Error(e.message);
    }
  };
let toDropdown = (modelList) => {
    try {
      let optionList = [];
      modelList.forEach((model) => {
        let value = model["department_table_uuid"];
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
        return model["department_name"];
    } catch (e) {
        throw new Error(e.message);
    }
};
module.exports = {
    getKeysEdit,
    getValuesEdit,
    getIndexEdit,
    getKeysCreate,
    getValuesCreate,
    getValuesDelete,
    getIndexCreate,
    getSqlCreate,
    getSqlEdit,
    getSqlList,
    getSqlDelete,
    getSqlView,
    getSqlDropdown,
    toDropdown
};
