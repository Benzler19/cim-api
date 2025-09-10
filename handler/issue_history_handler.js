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
        keyList.push("issue_type_table_uuid");
        keyList.push("device_history_table_uuid");
        keyList.push("site_table_uuid");
        keyList.push("updateby");
        keyList.push("updatedate");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("issue_type_table_uuid");
        keyList.push("device_history_table_uuid");
        keyList.push("site_table_uuid");
        keyList.push("updateby");
        keyList.push("updatedate");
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
            "INSERT INTO issue_history_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE issue_history_table WHERE issue_history_table_uuid = $1 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE issue_history_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE issue_history_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM issue_history_table"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM issue_history_table WHERE issue_history_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.issue_type_table_uuid);
        valuelist.push(data.device_history_table_uuid);
        valuelist.push(data.site_table_uuid);
        valuelist.push(data.updateby);
        valuelist.push(data.updatedate);
        valuelist.push(data.description);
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
        valuelist.push(data.issue_type_table_uuid);
        valuelist.push(data.device_history_table_uuid);
        valuelist.push(data.site_table_uuid);
        valuelist.push(data.updateby);
        valuelist.push(data.updatedate);
        valuelist.push(data.description);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.issue_type_table_uuid = req.body["issue_type_table_uuid"];
        model.device_history_table_uuid = req.body["device_history_table_uuid"];
        model.site_table_uuid = req.body["site_table_uuid"];
        model.updateby = req.body["updateby"];
        model.updatedate = req.body["updatedate"];
        model.description = req.body["description"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.issue_history_table_uuid = req.body["issue_history_table_uuid"];
        model.issue_type_table_uuid = req.body["issue_type_table_uuid"];
        model.device_history_table_uuid = req.body["device_history_table_uuid"];
        model.site_table_uuid = req.body["site_table_uuid"];
        model.updateby = req.body["updateby"];
        model.updatedate = req.body["updatedate"];
        model.description = req.body["description"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vm_issue_history_table_dropdown" 
    } catch (e) {
      throw new Error(e.message);
    }
  };
let toDropdown = (modelList) => {
    try {
      let optionList = [];
      modelList.forEach((model) => {
        let value = model["issue_history_table_uuid"];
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
        return model["device_history_table_uuid"];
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
