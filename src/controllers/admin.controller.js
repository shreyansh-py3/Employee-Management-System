const Employee = require("../models/employee.model");
const jwt = require("jsonwebtoken");
const { INTERNAL_ERROR } = require("../utils/messages");

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const isValidAdmin =
            email === process.env.ADMIN_EMAIL &&
            password === process.env.ADMIN_PASSWORD;

        if (!isValidAdmin) {
            return res.redirect("/?error=Invalid email or password");
        }

        const token = jwt.sign({ email: process.env.ADMIN_EMAIL }, process.env.ACCESS_TOKEN_SECRET, {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        });
        res.cookie("token", token, { httpOnly: true });
        res.redirect("/api/v1/admin/dashboard");
    } catch (error) {
        res.status(500).render("login", {
            title: "Admin Login",
            bodyClass: "auth-page",
            error: INTERNAL_ERROR
        });
    }
}

const adminDashboard = async (req, res) => {
    try {
        const employeeCount = await Employee.countDocuments({});
        res.render("dashboard", {
            title: "Dashboard",
            bodyClass: "app-page",
            employeeCount
        });
    } catch (error) {
        res.status(500).send(INTERNAL_ERROR);
    }
}

const adminLogout = (req, res) => {
    res.clearCookie("token");
    res.redirect("/");
}

module.exports = {
    adminLogin,
    adminDashboard,
    adminLogout
}