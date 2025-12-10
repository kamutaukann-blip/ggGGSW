{
  "name": "Transaction",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "date": {
      "type": "string",
      "format": "date-time",
      "description": "Transaction date"
    },
    "items": {
      "type": "array",
      "description": "Transaction items",
      "items": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "price": {
            "type": "number"
          },
          "quantity": {
            "type": "number"
          },
          "itemType": {
            "type": "string"
          }
        }
      }
    },
    "subtotal": {
      "type": "number",
      "description": "Subtotal amount"
    },
    "discount": {
      "type": "number",
      "description": "Discount amount"
    },
    "total": {
      "type": "number",
      "description": "Total amount"
    },
    "paymentMethod": {
      "type": "string",
      "enum": [
        "cash",
        "qris",
        "transfer"
      ],
      "description": "Payment method"
    },
    "cashReceived": {
      "type": "number",
      "description": "Cash received"
    },
    "change": {
      "type": "number",
      "description": "Change given"
    },
    "operator": {
      "type": "string",
      "description": "Operator name"
    },
    "cashier": {
      "type": "string",
      "description": "Cashier name"
    }
  },
  "required": [
    "storeCode",
    "date",
    "total"
  ]
}