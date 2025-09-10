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
        keyList.push("employee_code");
        keyList.push("first_name");
        keyList.push("last_name");
        keyList.push("birthday");
        keyList.push("citizen_id");
        keyList.push("department_table_uuid");
        keyList.push("contact_table_uuid");
        keyList.push("startdate");
        keyList.push("employee_type");
        keyList.push("position_table_uuid");
        keyList.push("bureaus_table_uuid");
        keyList.push("prefix_table_uuid");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("employee_table_uuid");
        keyList.push("employee_code");
        keyList.push("first_name");
        keyList.push("last_name");
        keyList.push("birthday");
        keyList.push("citizen_id");
        keyList.push("department_table_uuid");
        keyList.push("contact_table_uuid");
        keyList.push("startdate");
        keyList.push("employee_type");
        keyList.push("position_table_uuid");
        keyList.push("bureaus_table_uuid");
        keyList.push("prefix_table_uuid");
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
            "INSERT INTO employee_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE employee_table SET  is_active  =  $1  WHERE employee_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE employee_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE employee_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_employee_table_list"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_employee_table_item WHERE employee_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.employee_code);
        valuelist.push(data.first_name);
        valuelist.push(data.last_name);
        valuelist.push(data.birthday);
        valuelist.push(data.citizen_id);
        valuelist.push(data.department_table_uuid);
        valuelist.push(data.contact_table_uuid);
        valuelist.push(data.startdate);
        valuelist.push(data.employee_type);
        valuelist.push(data.position_table_uuid);
        valuelist.push(data.bureaus_table_uuid);
        valuelist.push(data.prefix_table_uuid);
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
        valuelist.push(data.employee_table_uuid);
        valuelist.push(data.employee_code);
        valuelist.push(data.first_name);
        valuelist.push(data.last_name);
        valuelist.push(data.birthday);
        valuelist.push(data.citizen_id);
        valuelist.push(data.department_table_uuid);
        valuelist.push(data.contact_table_uuid);
        valuelist.push(data.startdate);
        valuelist.push(data.employee_type);
        valuelist.push(data.position_table_uuid);
        valuelist.push(data.bureaus_table_uuid);
        valuelist.push(data.prefix_table_uuid);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        const create_date = new Date().toISOString();
        var model = {};
        model.employee_code = req.body["employee_code"];
        model.first_name = req.body["first_name"];
        model.last_name = req.body["last_name"];
        model.birthday = req.body["birthday"];
        model.citizen_id = req.body["citizen_id"];
        model.department_table_uuid = req.body["department_table_uuid"];
        model.contact_table_uuid = req.body["contact_table_uuid"];
        model.startdate = req.body["startdate"];
        model.employee_type = req.body["employee_type"];
        model.position_table_uuid = req.body["position_table_uuid"];
        model.bureaus_table_uuid = req.body["bureaus_table_uuid"];
        model.prefix_table_uuid = req.body["prefix_table_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.employee_table_uuid = req.body["employee_table_uuid"];
        model.employee_code = req.body["employee_code"];
        model.first_name = req.body["first_name"];
        model.last_name = req.body["last_name"];
        model.birthday = req.body["birthday"];
        model.citizen_id = req.body["citizen_id"];
        model.department_table_uuid = req.body["department_table_uuid"];
        model.contact_table_uuid = req.body["contact_table_uuid"];
        model.startdate = req.body["startdate"];
        model.employee_type = req.body["employee_type"];
        model.position_table_uuid = req.body["position_table_uuid"];
        model.bureaus_table_uuid = req.body["bureaus_table_uuid"];
        model.prefix_table_uuid = req.body["prefix_table_uuid"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vm_employee_table_dropdown" 
    } catch (e) {
      throw new Error(e.message);
    }
  };
let toDropdown = (modelList) => {
    try {
      let optionList = [];
      modelList.forEach((model) => {
        let value = model["employee_table_uuid"];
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
        return model["employee_name"];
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
