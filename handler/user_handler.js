const mTools = require("../shared/tools/tools");
//const mAuth = require("../services/authen_services");
const bcrypt = require("bcrypt");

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
let getIndexEditNoPassword = (req) => {
  try {
    var data = toEditModelNoPassword(req);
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
    keyList.push("username");
    keyList.push("password");
    keyList.push("role_table_uuid");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getKeysEdit = (req) => {
  try {
      let keyList = [];
      keyList.push("user_table_uuid")
      keyList.push("username");
      keyList.push("password");
      keyList.push("role_table_uuid");
      return keyList;
  } catch (e) {
      throw new Error(e.message);
  }
};
let getKeysEditNoPassword = (req) => {
  try {
    let keyList = [];
    keyList.push("username");
    keyList.push("password");
    keyList.push("role_table_uuid");
    return keyList;
  } catch (e) {
    throw new Error(e.message);
  }
};
let getRoWAuth = (list) => {
  list.forEach((element) => {
    element["rowAuthorize"] = 4;
  });
};
let getSqlCreate = (req) => {
  try {
    const keys = getKeysCreate(req);
    const index = getIndexCreate(req);
    return (
      "INSERT INTO user_table (" + keys + ") values (" + index + ") RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDelete = (model) => {
  try {
    return "DELETE FROM user_table WHERE user_table_uuid = $1 RETURNING *";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlDropdown = (req) => {
  try {
    return "SELECT * FROM vw_user_table_dropdown " + mTools.getCondition(req);
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEdit = (req) => {
  try {
    const keys = getKeysEdit(req);
    const index = getIndexEdit(req);
    return (
      "UPDATE user_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE user_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlEditNoPassword = (req) => {
  try {
    const keys = getKeysEditNoPassword(req);
    const index = getIndexEditNoPassword(req);
    return (
      "UPDATE user_table SET" +
      " ( " +
      keys +
      " ) = ( " +
      index +
      " ) " +
      "WHERE user_table_uuid = $1 RETURNING *"
    );
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlList = (req) => {
  try {
    // return "SELECT * FROM vw_user_table_list " + mTools.getCondition(req);
    return "SELECT * FROM vw_user_table_list ";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getSqlView = (model) => {
  try {
    return "SELECT * FROM vw_user_table_item WHERE user_table_uuid = $1";
  } catch (e) {
    throw new Error(e.message);
  }
};
let getValuesCreate = (model) => {
  try {
    var data = toCreateModel(model);
    let valuelist = [];
    valuelist.push(data.username);
    valuelist.push(data.password);
    valuelist.push(data.role_table_uuid);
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
    valuelist.push(data.user_table_uuid);
    valuelist.push(data.username);
    valuelist.push(data.password);
    valuelist.push(data.role_table_uuid);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let getValuesEditNoPassword = (model) => {
  try {
    var data = toEditModelNoPassword(model);
    let valuelist = [];
    valuelist.push(data.username);
    valuelist.push(data.password);
    valuelist.push(data.role_table_uuid);
    return valuelist;
  } catch (error) {
    throw new Error(error.message);
  }
};
let toCreateModel = (req) => {
  try {
    const create_date = new Date().toISOString();
    var model = {};
    // const ended = bcrypt.hashSync("Pa$$w0rd", 10);
    // console.log("bcypeEncode", ended);
    // const decode = bcrypt.("Pa$$w0rd", ended);
    // console.log("bcypeEncode", decode);
    // console.log(
    //   "bcrypt.hashSync",
    //   bcrypt.hashSync(
    //     req.body["user_password"],
    //     process.env.SECRET_KEY_PASSWORD
    //   )
    // );
    model.username = req.body["username"];
    model.password = bcrypt.hashSync(req.body["password"], 10);
    model.role_table_uuid = req.body["role_table_uuid"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDropdown = (modelList) => {
  try {
    let optionList = [];
    modelList.forEach((model) => {
      let value = model["user_table_uuid"];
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
    return model["username"];
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModel = (req) => {
  try {
    const update_date = new Date().toISOString();
    var model = {};
    model.user_table_uuid = req.body["user_table_uuid"];
    model.username = req.body["username"];
    model.password = bcrypt.hashSync(req.body["password"], 10);
    model.role_table_uuid = req.body["role_table_uuid"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};
let toEditModelNoPassword = (req) => {
  try {
    const update_date = new Date().toISOString();
    var model = {};
    model.user_table_uuid = req.body["user_table_uuid"];
    model.username = req.body["username"];
    model.role_table_uuid = req.body["role_table_uuid"];
    return model;
  } catch (e) {
    throw new Error(e.message);
  }
};

module.exports = {
  toDropdown,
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
  getRoWAuth,
  getValuesEditNoPassword,
  getSqlEditNoPassword,
  toEditModelNoPassword,
};
