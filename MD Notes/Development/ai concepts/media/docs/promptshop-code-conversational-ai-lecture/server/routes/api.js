import { Router } from 'express';
import { listProducts } from '../controllers/productController.js';
import { createOrder } from '../controllers/orderController.js';
const router = Router();
router.get('/products', listProducts);
router.post('/orders', createOrder);
export default router;
