{
  "name": "Expense",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "date": {
      "type": "string",
      "format": "date-time",
      "description": "Expense date"
    },
    "description": {
      "type": "string",
      "description": "Expense description"
    },
    "amount": {
      "type": "number",
      "description": "Expense amount"
    },
    "operator": {
      "type": "string",
      "description": "Operator who recorded"
    }
  },
  "required": [
    "storeCode",
    "date",
    "description",
    "amount"
  ]
}