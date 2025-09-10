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
        keyList.push("company_name");
        keyList.push("address_table_uuid");
        keyList.push("contact_table_uuid");
        keyList.push("attachment_id");
        keyList.push("industry");
        keyList.push("created_at");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("company_table_uuid");
        keyList.push("company_name");
        keyList.push("address_table_uuid");
        keyList.push("contact_table_uuid");
        keyList.push("attachment_id");
        keyList.push("industry");
        keyList.push("updated_at");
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
            "INSERT INTO company_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE company_table SET  is_active  =  $1  WHERE company_table_uuid = $2 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE company_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE company_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_company_table_list"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_company_table_item WHERE company_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.company_name);
        valuelist.push(data.address_table_uuid);
        valuelist.push(data.contact_table_uuid);
        valuelist.push(data.attachment_id);
        valuelist.push(data.industry);
        valuelist.push(data.created_at);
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
        valuelist.push(data.company_table_uuid);
        valuelist.push(data.company_name);
        valuelist.push(data.address_table_uuid);
        valuelist.push(data.contact_table_uuid);
        valuelist.push(data.attachment_id);
        valuelist.push(data.industry);
        valuelist.push(data.updated_at);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.company_name = req.body["company_name"];
        model.address_table_uuid = req.body["address_table_uuid"];
        model.contact_table_uuid = req.body["contact_table_uuid"];
        model.attachment_id = req.body["attachment_id"];
        model.industry = req.body["industry"];
        model.created_at = req.body["created_at"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.company_table_uuid = req.body["company_table_uuid"];
        model.company_name = req.body["company_name"];
        model.address_table_uuid = req.body["address_table_uuid"];
        model.contact_table_uuid = req.body["contact_table_uuid"];
        model.attachment_id = req.body["attachment_id"];
        model.industry = req.body["industry"];
        model.updated_at = req.body["updated_at"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
      return "SELECT * FROM vm_company_table_dropdown" 
    } catch (e) {
      throw new Error(e.message);
    }
  };
let toDropdown = (modelList) => {
    try {
      let optionList = [];
      modelList.forEach((model) => {
        let value = model["company_table_uuid"];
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
        return model["company_name"];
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
