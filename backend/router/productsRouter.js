import express from "express"
import { createProductController,
         deletedProductController,
         getAllProductsController,
         getProductByIdController,
         replaceProductController,
         updatedProductController,
         } from "../controllers/productsController.js"
import validateProduct from "../middleware/validateProduct .js"
import { protect, restrictTo } from "../middleware/authMiddleware.js"
import upload from "../middleware/uploadMiddleware.js"


const router=express.Router()

router.get("/",getAllProductsController)
router.get("/:id",getProductByIdController)
router.post("/",protect,restrictTo("admin"), upload.single("image"),validateProduct("create"),createProductController)
router.put("/:id",protect,restrictTo("admin"),upload.single("image"),validateProduct("replace"),replaceProductController)
router.patch("/:id",protect,restrictTo("admin"), upload.single("image"),validateProduct("update"),updatedProductController)
router.delete("/:id",protect,restrictTo("admin"),deletedProductController)

export default router


