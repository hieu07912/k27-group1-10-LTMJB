const express = require('express');
const { body } = require('express-validator');
const { getAll, getById, updateProfile, deleteUser } = require('../controllers/user.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const router = express.Router();

router.use(protect);

router.get('/', adminOnly, getAll);
router.put(
  '/my',
  validate([
    body('name').isLength({ min: 2, max: 100 }).withMessage('Tên phải từ 2 đến 100 ký tự.'),
    body('avatar').optional({ nullable: true }).isString().withMessage('Avatar không hợp lệ.')
  ]),
  updateProfile
);

router.get('/:id', getById);

router.delete('/:id', adminOnly, deleteUser);

module.exports = router;
