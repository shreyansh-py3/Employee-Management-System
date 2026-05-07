const Employee = require('../models/employee.model');
const { INTERNAL_ERROR } = require("../utils/messages");

const addEmployee = async (req, res) => {
    const { name, email, phone, department, salary, address } = req.body;
    try {
        const newEmployee = new Employee({
            name,
            email,
            phone,
            department,
            salary,
            address
        });
        await newEmployee.save();
        res.redirect('/api/v1/employee/view');
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const viewEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.render('employees', {
            title: 'Employees',
            bodyClass: 'app-page',
            employees
        });
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const editEmployee = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, department, salary, address } = req.body;
    try {
        await Employee.findByIdAndUpdate(id, {
            name,
            email,
            phone,
            department,
            salary,
            address
        });
        res.redirect('/api/v1/employee/view');
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const deleteEmployee = async (req, res) => {
    const { id } = req.params;
    try {
        await Employee.findByIdAndDelete(id);
        res.redirect('/api/v1/employee/view');
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const showEditForm = async (req, res) => {
    const { id } = req.params;
    try {
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.redirect('/api/v1/employee/view');
        }
        res.render('edit-employee', {
            title: 'Edit Employee',
            bodyClass: 'app-page',
            employee
        });
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const showAddForm = (req, res) => {
    res.render('add-employee', {
        title: 'Add Employee',
        bodyClass: 'app-page'
    });
}

module.exports = {
    addEmployee,
    viewEmployees,
    editEmployee,
    deleteEmployee,
    showEditForm,
    showAddForm
}