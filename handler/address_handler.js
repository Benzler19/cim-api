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
        keyList.push("address_info");
        keyList.push("province_table_uuid");
        keyList.push("district_table_uuid");
        keyList.push("sub_district_table_uuid");
        keyList.push("ref_uuid");
        keyList.push("ref_type");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("address_table_uuid");
        keyList.push("address_info");
        keyList.push("province_table_uuid");
        keyList.push("district_table_uuid");
        keyList.push("sub_district_table_uuid");
        keyList.push("ref_uuid");
        keyList.push("ref_type");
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
            "INSERT INTO address_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "DELETE FROM address_table   WHERE address_table_uuid = $1 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE address_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE address_table_uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM vm_address_table_list"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM vm_address_table_item WHERE address_table_uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.address_info);
        valuelist.push(data.province_table_uuid);
        valuelist.push(data.district_table_uuid);
        valuelist.push(data.sub_district_table_uuid);
        valuelist.push(data.ref_uuid);
        valuelist.push(data.ref_type);
        return valuelist;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesDelete = (req) => {
    try {
        const key = req.body.primaryKey;
        let valuelist = [];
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
        valuelist.push(data.address_table_uuid);
        valuelist.push(data.address_info);
        valuelist.push(data.province_table_uuid);
        valuelist.push(data.district_table_uuid);
        valuelist.push(data.sub_district_table_uuid);
        valuelist.push(data.ref_uuid);
        valuelist.push(data.ref_type);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.address_info = req.body["address_info"];
        model.province_table_uuid = req.body["province_table_uuid"];
        model.district_table_uuid = req.body["district_table_uuid"];
        model.sub_district_table_uuid = req.body["sub_district_table_uuid"];
        model.ref_uuid = req.body["ref_uuid"];
        model.ref_type = req.body["ref_type"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.address_table_uuid = req.body["address_table_uuid"];
        model.address_info = req.body["address_info"];
        model.province_table_uuid = req.body["province_table_uuid"];
        model.district_table_uuid = req.body["district_table_uuid"];
        model.sub_district_table_uuid = req.body["sub_district_table_uuid"];
        model.ref_uuid = req.body["ref_uuid"];
        model.ref_type = req.body["ref_type"];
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
        let value = model["address_table_uuid"];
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
