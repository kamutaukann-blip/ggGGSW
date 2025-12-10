{
  "name": "Table",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "name": {
      "type": "string",
      "description": "Table name/number"
    },
    "status": {
      "type": "string",
      "enum": [
        "available",
        "occupied"
      ],
      "default": "available",
      "description": "Table status"
    },
    "costPerHour": {
      "type": "number",
      "description": "Rental cost per hour"
    },
    "startTime": {
      "type": "number",
      "description": "Session start timestamp"
    },
    "endTime": {
      "type": "number",
      "description": "Session end timestamp"
    },
    "duration": {
      "type": "number",
      "description": "Duration in minutes"
    },
    "currentCustomer": {
      "type": "string",
      "description": "Current customer name"
    },
    "useRemote": {
      "type": "boolean",
      "default": false,
      "description": "Enable remote control for this table"
    },
    "remoteOn": {
      "type": "string",
      "description": "URL to turn on lamp"
    },
    "remoteOff": {
      "type": "string",
      "description": "URL to turn off lamp"
    }
  },
  "required": [
    "storeCode",
    "name",
    "costPerHour"
  ]
}