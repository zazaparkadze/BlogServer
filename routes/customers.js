const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customersController');
const verifyRoles = require('../middleware/verifyRoles');
const  rolesList = require('../config/rolesList');

router.route('/')
    .get(customerController.getAllCustomers)
    .post(verifyRoles(rolesList.admin, rolesList.editor), customerController.createCustomer)
    .put(verifyRoles(rolesList.admin, rolesList.editor), customerController.updateCustomer)
    .delete(verifyRoles(rolesList.admin), customerController.deleteCustomer);

router.route('/:_id')
    .get(customerController.getCustomer);

module.exports = router;