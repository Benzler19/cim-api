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
        keyList.push("device_name");
        keyList.push("device_ip");
        keyList.push("device_mac");
        keyList.push("device_id");
        keyList.push("device_rssi");
        keyList.push("device_temp");
        keyList.push("device_type");
        keyList.push("batt_power");
        keyList.push("batt_current");
        keyList.push("batt_voltage");
        keyList.push("pea_power");
        keyList.push("pea_current");
        keyList.push("pea_voltage");
        keyList.push("cam_power");
        keyList.push("cam_current");
        keyList.push("cam_voltage");
        keyList.push("longitude");
        keyList.push("latitude");
        keyList.push("createdAt");
        return keyList;
    } catch (e) {
        throw new Error(e.message);
    }
};

let getKeysEdit = (req) => {
    try {
        let keyList = [];
        keyList.push("device_name");
        keyList.push("device_ip");
        keyList.push("device_mac");
        keyList.push("device_id");
        keyList.push("device_rssi");
        keyList.push("device_temp");
        keyList.push("device_type");
        keyList.push("batt_power");
        keyList.push("batt_current");
        keyList.push("batt_voltage");
        keyList.push("pea_power");
        keyList.push("pea_current");
        keyList.push("pea_voltage");
        keyList.push("cam_power");
        keyList.push("cam_current");
        keyList.push("cam_voltage");
        keyList.push("longitude");
        keyList.push("latitude");
        keyList.push("updatedAt");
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
            "INSERT INTO device_table (" + keys + ") values (" + index + ") RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlDelete = (model) => {
    try {
        return "UPDATE device_table  WHERE uuid = $1 RETURNING *";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlEdit = (req) => {
    try {
        const keys = getKeysEdit(req);
        const index = getIndexEdit(req);
        return (
            "UPDATE device_table SET" +
            " ( " +
            keys +
            " ) = ( " +
            index +
            " ) " +
            "WHERE uuid = $1 RETURNING *"
        );
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlList = (req) => {
    try {
        return "SELECT * FROM device_table ORDER BY id ASC"
    } catch (e) {
        throw new Error(e.message);
    }
};

let getSqlView = (model) => {
    try {
        return "SELECT * FROM device_table WHERE uuid = $1";
    } catch (e) {
        throw new Error(e.message);
    }
};

let getValuesCreate = (model) => {
    try {
        var data = toCreateModel(model);
        let valuelist = [];
        valuelist.push(data.device_name);
        valuelist.push(data.device_ip);
        valuelist.push(data.device_mac);
        valuelist.push(data.device_id);
        valuelist.push(data.device_rssi);
        valuelist.push(data.device_temp);
        valuelist.push(data.device_type);
        valuelist.push(data.batt_power);
        valuelist.push(data.batt_current);
        valuelist.push(data.batt_voltage);
        valuelist.push(data.pea_power);
        valuelist.push(data.pea_current);
        valuelist.push(data.pea_voltage);
        valuelist.push(data.cam_power);
        valuelist.push(data.cam_current);
        valuelist.push(data.cam_voltage);
        valuelist.push(data.longitude);
        valuelist.push(data.latitude);
        valuelist.push(data.createdAt);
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
        valuelist.push(data.device_name);
        valuelist.push(data.device_ip);
        valuelist.push(data.device_mac);
        valuelist.push(data.device_id);
        valuelist.push(data.device_rssi);
        valuelist.push(data.device_temp);
        valuelist.push(data.device_type);
        valuelist.push(data.batt_power);
        valuelist.push(data.batt_current);
        valuelist.push(data.batt_voltage);
        valuelist.push(data.pea_power);
        valuelist.push(data.pea_current);
        valuelist.push(data.pea_voltage);
        valuelist.push(data.cam_power);
        valuelist.push(data.cam_current);
        valuelist.push(data.cam_voltage);
        valuelist.push(data.longitude);
        valuelist.push(data.latitude);
        valuelist.push(data.updatedAt);
        return valuelist;
    } catch (error) {
        throw new Error(error.message);
    }
};

let toCreateModel = (req) => {
    try {
        var model = {};
        model.device_name = req.body["device_name"];
        model.device_ip = req.body["device_ip"];
        model.device_mac = req.body["device_mac"];
        model.device_id = req.body["device_id"];
        model.device_rssi = req.body["device_rssi"];
        model.device_temp = req.body["device_temp"];
        model.device_type = req.body["device_type"];
        model.batt_power = req.body["batt_power"];
        model.batt_current = req.body["batt_current"];
        model.batt_voltage = req.body["batt_voltage"];
        model.pea_power = req.body["pea_power"];
        model.pea_current = req.body["pea_current"];
        model.pea_voltage = req.body["pea_voltage"];
        model.cam_power = req.body["cam_power"];
        model.cam_current = req.body["cam_current"];
        model.cam_voltage = req.body["cam_voltage"];
        model.longitude = req.body["longitude"];
        model.latitude = req.body["latitude"];
        model.createdAt = req.body["createdAt"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};

let toEditModel = (req) => {
    try {
        var model = {};
        model.device_name = req.body["device_name"];
        model.device_ip = req.body["device_ip"];
        model.device_mac = req.body["device_mac"];
        model.device_id = req.body["device_id"];
        model.device_rssi = req.body["device_rssi"];
        model.device_temp = req.body["device_temp"];
        model.device_type = req.body["device_type"];
        model.batt_power = req.body["batt_power"];
        model.batt_current = req.body["batt_current"];
        model.batt_voltage = req.body["batt_voltage"];
        model.pea_power = req.body["pea_power"];
        model.pea_current = req.body["pea_current"];
        model.pea_voltage = req.body["pea_voltage"];
        model.cam_power = req.body["cam_power"];
        model.cam_current = req.body["cam_current"];
        model.cam_voltage = req.body["cam_voltage"];
        model.longitude = req.body["longitude"];
        model.latitude = req.body["latitude"];
        model.createdAt = req.body["createdAt"];
        return model;
    } catch (e) {
        throw new Error(e.message);
    }
};
let getSqlDropdown = (req) => {
    try {
        return "SELECT * FROM vm_device_table_dropdown"
    } catch (e) {
        throw new Error(e.message);
    }
};
let toDropdown = (modelList) => {
    try {
        let optionList = [];
        modelList.forEach((model) => {
            let value = model["uuid"];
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
        return model["device_name"];
    } catch (e) {
        throw new Error(e.message);
    }
};

let addUpdateDevice = (req) => {
    try {
        const date = new Date();
        const { id } = req.params;
        const { device_name } = req.body;
        const query = {
            text: 'UPDATE device_table SET device_name = $1, device_type = 1 WHERE id = $2 RETURNING *',
            values: [device_name, id],
        };
        console.log(query)
        return query;
    } catch (error) {
        throw new Error(error.message);
    }
}

let findOne = (req) => {
    try {
        const { id } = req.params;
        return `SELECT * FROM device_table WHERE id = ${id} LIMIT 1`;
    } catch (error) {
        throw new Error(error.message);
    }
}

let updateType = (req) => {
    try {
        const {id} = req.params;
        const query = {
            text: 'UPDATE device_table SET device_type = 0 WHERE id = $1 RETURNING *',
            values: [id]
        }
        return query;
    } catch (error) {
        throw new Error(error.message);
    }
}

let getSqlViewbydistrick = (model) => {
    try {
        return "SELECT * FROM vm_device_table_by_districk_item  ";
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
    toDropdown,
    addUpdateDevice,
    findOne,
    updateType,
    getSqlViewbydistrick
};
