let getCondition = (req) => {
  try {
    const authorization = req.headers["authorization"].split(" ");
    const company_uuid = authorization[1];
    const branch_uuid = authorization[2];

    let condintionList = [];
    let operatorList = [];
    let sqlCommand =
      "where company_uuid = " +
      "'" +
      company_uuid +
      "'" +
      " AND branch_uuid = " +
      "'" +
      branch_uuid +
      "'";

    req.body.conditions.forEach((element) => {
      let columnName = element.columnName;
      let value = "'" + element.value + "'";
      if (element.value) {
        value = "'" + element.value + "'";
      } else {
        value = null;
      }
      let operator = element.operator;
      let equalityOperator = element.equalityOperator;
      let command = columnName + equalityOperator + value;
      let operatorStr = operator;

      operatorList.push(operatorStr);
      condintionList.push(command);
    });

    condintionList.forEach((item, index) => {
      sqlCommand = sqlCommand + operatorList[index] + item;
    });

    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};

let getConditionFieldChange = (req) => {
  try {
    const authorization = req.headers["authorization"].split(" ");
    const company_uuid = authorization[1];
    const branch_uuid = authorization[2];

    let sqlCommand =
      "where company_uuid = " +
      "'" +
      company_uuid +
      "'" +
      " AND branch_uuid = " +
      "'" +
      branch_uuid +
      "'";

    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
let getConditionCompany = (req) => {
  try {
    const authorization = req.headers["authorization"].split(" ");
    const company_uuid = authorization[1];
    const branch_uuid = authorization[2];
    let condintionList = [];
    let operatorList = [];
    let sqlCommand = "where company_uuid = " + "'" + company_uuid + "'";
    req.body.conditions.forEach((element) => {
      let columnName = element.columnName;
      let value = "'" + element.value + "'";
      let operator = element.operator;
      let equalityOperator = element.equalityOperator;
      let command = columnName + " " + equalityOperator + " " + value;
      let operatorStr = " " + operator + " ";
      operatorList.push(operatorStr);
      condintionList.push(command);
    });
    let i = 0;
    condintionList.forEach((item) => {
      if (i == 0) {
        sqlCommand = sqlCommand + " " + item;
      } else {
        sqlCommand = sqlCommand + " " + operatorList[i] + " " + item;
      }

      i = i + 1;
    });
    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
let getConditionOnly = (req) => {
  try {
    let condintionList = [];
    let operatorList = [];
    let sqlCommand = "where ";
    req.body.conditions.forEach((element) => {
      let columnName = element.columnName;
      let value = "'" + element.value + "'";
      let operator = element.operator;
      let equalityOperator = element.equalityOperator;
      let command = columnName + " " + equalityOperator + " " + value;
      let operatorStr = " " + operator + " ";
      operatorList.push(operatorStr);
      condintionList.push(command);
    });
    let i = 0;
    condintionList.forEach((item) => {
      if (i == 0) {
        sqlCommand = sqlCommand + " " + item;
      } else {
        sqlCommand = sqlCommand + " " + operatorList[i] + " " + item;
      }

      i = i + 1;
    });
    if (sqlCommand != "where ") {
      return sqlCommand;
    } else {
      return "";
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
let getConditionCompanyAndBranch = (req) => {
  try {
    const authorization = req.headers["authorization"].split(" ");
    const company_uuid = authorization[1];
    const branch_uuid = authorization[2];
    let sqlCommand =
      "where company_uuid = " +
      "'" +
      company_uuid +
      "' AND branch_uuid = '" +
      branch_uuid +
      "'";

    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
let getConditionCompanyAndBranchByResign = (cpuandbu) => {
  try {
    const company_uuid = cpuandbu.company_uuid;
    const branch_uuid = cpuandbu.branch_uuid;
    let sqlCommand =
      "where company_uuid = " +
      "'" +
      company_uuid +
      "' AND branch_uuid = '" +
      branch_uuid +
      "'";
    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
let toDateCurrectFormat = (date) => {
  try {
    if (date == null) {
      return null;
    } else {
      date = date
        .toString()
        .replace("-", "/")
        .replace("-", "/")
        .replace(" ", "/");

      return stringToDate(date, "dd/MM/yyyy", "/");
    }
  } catch (e) {
    console.log("E :", e);
    throw new Error(e.message);
  }
};
let toDateCurrectFormatMMDDYYYY = (date) => {
  try {
    if (date == null) {
      return null;
    } else {
      date = date
        .toString()
        .replace("-", "/")
        .replace("-", "/")
        .replace(" ", "/");

      return stringToDate(date, "MM/dd/yyyy", "/");
    }
  } catch (e) {
    console.log("E :", e);
    throw new Error(e.message);
  }
};
function dateToString(_date) {
  var x = new Date(_date);
  var dd = x.getDate();
  var mm = x.getMonth() + 1;
  var yyyy = x.getFullYear();
  return dd + "/" + mm + "/" + yyyy;
}
function stringToDate(_date, _format, _delimiter) {
  var formatLowerCase = _format.toLowerCase();
  var formatItems = formatLowerCase.split(_delimiter);
  var dateItems = _date.split(_delimiter);
  var monthIndex = formatItems.indexOf("mm");

  var dayIndex = formatItems.indexOf("dd");
  var yearIndex = formatItems.indexOf("yyyy");
  var month = parseInt(dateItems[monthIndex]);
  month -= 1;
  var formatedDate = new Date(dateItems[yearIndex], month, dateItems[dayIndex]);

  return formatedDate;
}
function getTHBEdate(date) {
  var x = new Date(
    stringToDate(date.toLocaleDateString("th-be"), "dd/MM/yyyy", "/")
  );
  var dd = String(x.getDate()).padStart(2, "0");
  var mm = x.getMonth() + 1;
  var yyyy = x.getFullYear();
  return dd + "/" + mm + "/" + yyyy;
}
function getTHBEdateYMD(date) {
  var x = new Date(
    stringToDate(date.toLocaleDateString("th-be"), "dd/MM/yyyy", "/")
  );
  var dd = String(x.getDate()).padStart(2, "0");
  var mm = x.getMonth() + 1;
  var yyyy = x.getFullYear();
  return yyyy + "/" + mm + "/" + dd;
}
function getTHBEdateYMDCustom(date) {
  var x = new Date(
    stringToDate(date.toLocaleDateString("th-be"), "dd/MM/yyyy", "/")
  );
  var dd = String(x.getDate()).padStart(2, "0");
  var mm = x.getMonth() + 1;
  var mmSrt = "";
  if (mm >= 10) {
    mmSrt = mm;
  } else {
    mmSrt = "0" + mm;
  }

  var yyyy = x.getFullYear();
  return yyyy + "-" + mmSrt + "-" + dd;
}
let getConditionByDimension = (req) => {
  console.log(req.body);
  try {
    const authorization = req.headers["authorization"].split(" ");
    const company_uuid = authorization[1];
    const branch_uuid = authorization[2];
    let condintionList = [];
    let operatorList = [];
    let sqlCommand =
      "where company_uuid = " +
      "'" +
      company_uuid +
      "'" +
      " AND branch_uuid = " +
      "'" +
      branch_uuid +
      "'";
    req.body.conditions.forEach((element) => {
      let columnName = element.columnName;
      let value = "'" + element.value + "'";
      if (element.value) {
        value = "'" + element.value[1].dimension1 + "'";
      } else {
        value = null;
      }
      let operator = element.operator;
      let equalityOperator = " IN ";
      // let equalityOperator = element.equalityOperator;

      let operatorStr = operator;
      let manyValue = [];
      let manyValueStr;
      element.value.forEach((value) => {
        manyValue.push("'" + value.dimension1 + "'");
      });
      manyValueStr = " ( " + manyValue.toString() + " )";
      let command = columnName + equalityOperator + manyValueStr;

      operatorList.push(operatorStr);
      condintionList.push(command);
    });

    condintionList.forEach((item, index) => {
      sqlCommand = sqlCommand + operatorList[index] + item;
    });
    console.log("------------", sqlCommand);
    if (company_uuid == undefined) {
      return "";
    } else {
      return sqlCommand;
    }
  } catch (e) {
    throw new Error(e.message);
  }
};
function newUuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    // tslint:disable-next-line:no-bitwise
    const r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
function dateToString2(_date) {
  var x = new Date(_date);
  var dd = String(x.getDate()).padStart(2, "0");
  var mm = String(x.getMonth() + 1).padStart(2, "0");
  var yyyy = x.getFullYear();
  return dd + "/" + mm + "/" + yyyy;
}

let toDateTimestamp = (date) => {
  try {
    if (date == null) {
      return null;
    } else {
      date = date
        .toString()
        .replace("/", "-")
        .replace("/", "-")
        .replace(" ", "-");

      return stringToDate2(date, "dd-MM-yyyy", "-");
    }
  } catch (e) {
    console.log("E :", e);
    throw new Error(e.message);
  }
};

function stringToDate2(_date, _format, _delimiter) {
  var formatLowerCase = _format.toLowerCase();
  var formatItems = formatLowerCase.split(_delimiter);
  var dateItems = _date.split(_delimiter);

  var monthIndex = formatItems.indexOf("mm");

  var dayIndex = formatItems.indexOf("dd");
  var yearIndex = formatItems.indexOf("yyyy");
  var month = parseInt(dateItems[monthIndex]);
  month -= 1;

  var x = new Date(dateItems[yearIndex], month, dateItems[dayIndex]);

  var dd = String(x.getDate()).padStart(2, "0");
  var mm = String(x.getMonth() + 1).padStart(2, "0");
  var yyyy = x.getFullYear();
  return yyyy + "-" + mm + "-" + dd;
}
function getTHBEdate2(date) {
  var x = new Date(
    stringToDate(date.toLocaleDateString("th-be"), "dd/MM/yyyy", "/")
  );
  var dd = String(x.getDate()).padStart(2, "0");
  var mm =  String(x.getMonth() + 1).padStart(2, "0");
  var yyyy = x.getFullYear();
  return dd + "/" + mm + "/" + yyyy;
}
module.exports = {
  getCondition,
  getConditionCompany,
  getConditionOnly,
  toDateCurrectFormat,
  dateToString,
  getConditionCompanyAndBranch,
  getConditionCompanyAndBranchByResign,
  getConditionFieldChange,
  getTHBEdate,
  getConditionByDimension,
  toDateCurrectFormatMMDDYYYY,
  newUuid,
  dateToString2,
  stringToDate,
  toDateTimestamp,
  stringToDate2,
  getTHBEdateYMD,
  getTHBEdateYMDCustom,
  getTHBEdate2
};
