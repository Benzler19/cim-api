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
        keyList.push("position_code");
        keyList.push("department_table_uuid");
        keyList.push("description");
        keyList.push("position_name");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("position_table_uuid");
        keyList.push("position_code");
        keyList.push("department_table_uuid");
        keyList.push("description");
        keyList.push("position_name");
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
            "INSERT INTO position_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE position_table SET  is_active  =  $1  WHERE position_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE position_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE position_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_position_table_list"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_position_table_item WHERE position_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.position_code);
        valuelist.push(data.department_table_uuid);
        valuelist.push(data.description);
        valuelist.push(data.position_name);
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
        valuelist.push(data.position_table_uuid);
        valuelist.push(data.position_code);
        valuelist.push(data.department_table_uuid);
        valuelist.push(data.description);
        valuelist.push(data.position_name);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.position_code = req.body["position_code"];
        model.department_table_uuid = req.body["department_table_uuid"];
        model.description = req.body["description"];
        model.position_name = req.body["position_name"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.position_table_uuid = req.body["position_table_uuid"];
        model.position_code = req.body["position_code"];
        model.department_table_uuid = req.body["department_table_uuid"];
        model.description = req.body["description"];
        model.position_name = req.body["position_name"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vm_position_table_dropdown" 
    } catch (e) {
      throw new Error(e.message);
    }
  };
let toDropdown = (modelList) => {
    try {
      let optionList = [];
      modelList.forEach((model) => {
        let value = model["position_table_uuid"];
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
        return model["position_code"];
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
