const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const { protect } = require('../middlewares/auth');
const { Op } = require('sequelize');

router.use(protect);

// @route   GET /api/employees
// @desc    Get all employees with pagination, search, filter, and sort
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 10, sort = 'createdAt', select } = req.query;
        const offset = (page - 1) * limit;

        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
                { department: { [Op.like]: `%${search}%` } }
            ];
        }

        // Additional filters
        const filters = { ...req.query };
        ['select', 'sort', 'page', 'limit', 'search'].forEach(p => delete filters[p]);
        Object.keys(filters).forEach(key => {
            where[key] = filters[key];
        });

        const { count, rows } = await Employee.findAndCountAll({
            where,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [[sort, 'DESC']]
        });

        res.status(200).json({
            success: true,
            total: count,
            data: rows,
            pagination: {
                page: parseInt(page),
                totalPages: Math.ceil(count / limit)
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// @route   GET /api/employees/:id
router.get('/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) return res.status(404).json({ success: false, message: 'Not found' });
        res.status(200).json({ success: true, data: employee });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// @route   POST /api/employees
router.post('/', async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({ success: true, data: employee });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

// @route   PUT /api/employees/:id
router.put('/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) return res.status(404).json({ success: false, message: 'Not found' });
        
        await employee.update(req.body);
        res.status(200).json({ success: true, data: employee });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

// @route   DELETE /api/employees/:id
router.delete('/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) return res.status(404).json({ success: false, message: 'Not found' });
        
        await employee.destroy(); // Soft delete because of paranoid: true
        res.status(200).json({ success: true, message: 'Successfully deleted' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
