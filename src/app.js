require("dotenv").config()
const express = require("express")
const connectDB = require('../src/db/db')
const cookieParser = require("cookie-parser")
const path = require("path")

connectDB()

const app = express()

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'templates/views'));

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(express.static(path.join(__dirname, "../public")))

const adminRouter = require('./routes/admin.routes')
const employeeRouter = require('./routes/employee.routes')
const viewRouter = require('./routes/view.routes')

app.use("/", viewRouter)
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/employee",employeeRouter)

module.exports = app