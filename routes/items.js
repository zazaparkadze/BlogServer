const express = require('express');
const router = express.Router();

const itemsController = require('../controllers/itemsController');

router.route('/')
    .get(itemsController.getAllItems)
    .post(itemsController.createItem)
    .put(itemsController.updateItem)
    .delete(itemsController.deleteItem);

router.route('/:id').get(itemsController.getItem);

module.exports = router;