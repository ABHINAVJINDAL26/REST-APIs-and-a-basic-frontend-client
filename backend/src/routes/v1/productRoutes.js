const express = require("express");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../../controllers/productController");
const { protect } = require("../../middlewares/authMiddleware");
const { validateRequired } = require("../../middlewares/validateBody");

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(validateRequired(["name", "price"]), createProduct)
  .get(getProducts);

router.route("/:id").get(getProductById).patch(updateProduct).delete(deleteProduct);

module.exports = router;
