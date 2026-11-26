const express = require("express")
const router = express.Router()

const { login } = require("../controllers/auth.Controllers")

router.post("/login", login)

module.exports = router