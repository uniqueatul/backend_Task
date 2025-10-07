const express = require('express');

const router = express.Router();

const{
    createUser,
    getusers,
    updateUser,
    deleteUser
} = require('../controller/userController');

router.post('/', createUser);
router.get('/', getusers);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;