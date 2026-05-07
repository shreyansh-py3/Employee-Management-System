const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.render("login", {
        title: "Admin Login",
        bodyClass: "auth-page",
        error: req.query.error || ""
    });
});

module.exports = router;