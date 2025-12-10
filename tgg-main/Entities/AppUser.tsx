{
  "name": "AppUser",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "name": {
      "type": "string",
      "description": "User name"
    },
    "pin": {
      "type": "string",
      "description": "Login PIN"
    },
    "role": {
      "type": "string",
      "enum": [
        "admin",
        "cashier"
      ],
      "description": "User role"
    }
  },
  "required": [
    "storeCode",
    "name",
    "pin",
    "role"
  ]
}