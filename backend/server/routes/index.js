const express = require('express')
const router = express.Router()

const {healthCheck} = require('../controller/healthController')

router.get('/' , healthCheck)

module.exports = router