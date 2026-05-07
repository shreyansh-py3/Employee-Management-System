const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect("/");
    }
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.admin = decoded;
        next();
    } catch (error) {
        res.redirect("/");
    }
}

module.exports = {
    auth
}