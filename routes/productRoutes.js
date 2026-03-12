const express = require("express");

const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct,
    categoryProduct
} = require("../controllers/productController");


// add
router.post("/products", addProduct);

// search FIRST
router.get("/products/search", searchProduct);

// category SECOND
router.get("/products/category", categoryProduct);

// get all
router.get("/products", getProducts);

// get by id LAST
router.get("/products/:id", getProductById);

// update
router.put("/products/:id", updateProduct);

// delete
router.delete("/products/:id", deleteProduct);


module.exports = router;