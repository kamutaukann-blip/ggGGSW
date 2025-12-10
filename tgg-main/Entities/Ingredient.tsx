{
  "name": "Ingredient",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "name": {
      "type": "string",
      "description": "Ingredient name"
    },
    "unit": {
      "type": "string",
      "description": "Unit of measurement (g, ml, pcs)"
    },
    "stock": {
      "type": "number",
      "description": "Current stock quantity"
    },
    "costPerUnit": {
      "type": "number",
      "description": "Cost per unit"
    }
  },
  "required": [
    "storeCode",
    "name",
    "unit"
  ]
}