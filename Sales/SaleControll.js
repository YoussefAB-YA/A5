const express = require('express')
const router = express.Router()
const service = require('./SaleService.js')

router.post('/add', service.add)         
router.get('/all', service.getAll)        

module.exports = router
