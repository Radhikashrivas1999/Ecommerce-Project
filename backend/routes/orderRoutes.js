const express = require('express');
const router = express.Router();
const { addOrderItems, getOrderById, getMyOrders, updateOrderToPaid, updateOrderToDelivered } = require('../controllers/orderController');

router.route('/').post(addOrderItems);
router.route('/myorders').get(getMyOrders);
router.route('/:id').get(getOrderById);
router.route('/:id/pay').put(updateOrderToPaid);
router.route('/:id/deliver').put(updateOrderToDelivered);

module.exports = router;
