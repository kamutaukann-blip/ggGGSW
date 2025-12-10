{
  "name": "Product",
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
    "category": {
      "type": "string",
      "description": "Product category"
    },
    "price": {
      "type": "number",
      "description": "Base price"
    },
    "priceVariants": {
      "type": "array",
      "description": "Price variants (manual input)",
      "items": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string"
          },
          "price": {
            "type": "number"
          }
        }
      }
    },
    "stock": {
      "type": "number",
      "description": "Current stock quantity"
    },
    "stockSource": {
      "type": "string",
      "enum": [
        "master",
        "ingredients"
      ],
      "default": "master",
      "description": "Stock source: master stock or ingredients"
    },
    "masterStockId": {
      "type": "string",
      "description": "Link to master stock if using master stock"
    },
    "isRecipe": {
      "type": "boolean",
      "description": "If true, product uses ingredients"
    },
    "ingredients": {
      "type": "array",
      "description": "Ingredients used if isRecipe is true",
      "items": {
        "type": "object",
        "properties": {
          "ingredientId": {
            "type": "string"
          },
          "amount": {
            "type": "number"
          }
        }
      }
    },
    "imageUrl": {
      "type": "string",
      "description": "Product image URL"
    }
  },
  "required": [
    "storeCode",
    "name",
    "price"
  ]
}