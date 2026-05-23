// ============================================================
// IMPORTS
// ============================================================
import express from "express";
import {
      createProduct, 
      getProducts,
      getProduct, 
      updateProduct, 
      deleteProduct
    } from "../controllers/productController.js";

// ============================================================
// ROUTER CONFIG
// ============================================================
const router = express.Router()

// ============================================================
// ROUTER REQUEST FOR ALL PRODUCTS
// ============================================================
router.get("/" ,getProducts)
router.get("/:id" ,getProduct)
router.post("/" ,createProduct)
router.put("/:id" ,updateProduct)
router.delete("/:id" ,deleteProduct)


// ============================================================
// EXPORT
// ============================================================
export default router;