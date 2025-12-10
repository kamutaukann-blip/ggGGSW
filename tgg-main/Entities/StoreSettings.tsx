{
  "name": "StoreSettings",
  "type": "object",
  "properties": {
    "storeCode": {
      "type": "string",
      "description": "Store identifier code"
    },
    "storeName": {
      "type": "string",
      "description": "Store name"
    },
    "address": {
      "type": "string",
      "description": "Store address"
    },
    "phone": {
      "type": "string",
      "description": "Store phone"
    },
    "qrisImageUrl": {
      "type": "string",
      "description": "QRIS payment image URL"
    },
    "receiptFooter": {
      "type": "string",
      "description": "Receipt footer text"
    }
  },
  "required": [
    "storeCode"
  ]
}