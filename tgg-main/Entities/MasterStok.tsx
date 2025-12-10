{
  "name": "MasterStock",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "name": {
      "type": "string",
      "description": "Product name"
    },
    "stock": {
      "type": "number",
      "description": "Stock quantity in warehouse"
    },
    "unit": {
      "type": "string",
      "description": "Unit (pcs, box, pack, etc)"
    }
  },
  "required": [
    "storeCode",
    "name",
    "stock"
  ]
}