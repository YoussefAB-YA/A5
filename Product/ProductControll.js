const express = require('express')
const router = express.Router()
const service = require('./ProductService.js')

router.get('/get-products', service.getAll)            
router.get('/get-product/:id', service.getById)         
router.post('/add', service.add)                       
router.post('/update-price', service.updatePrice)     
router.delete('/delete/:name', service.del)            
router.get('/total-sold', service.totalSold)          
router.get('/highest-stock', service.highestStock)   
router.get('/unsold-products', service.unsold)        


router.post('/add-category', (req, res) => {
  const { type = 'VARCHAR(50)' } = req.body
  service.db.query(`ALTER TABLE Product ADD COLUMN Category ${type}`, (err) => {
    if(err) return res.status(500).send(err)
    res.json({ msg: 'Category column added' })
  })
})

router.post('/remove-category', (req, res) => {
  service.db.query(`ALTER TABLE Product DROP COLUMN Category`, (err) => {
    if(err) return res.status(500).send(err)
    res.json({ msg: 'Category column removed' })
  })
})

router.post('/not-null-name', (req, res) => {
  service.db.query(`ALTER TABLE Product MODIFY productName VARCHAR(255) NOT NULL`, (err) => {
    if(err) return res.status(500).send(err)
    res.json({ msg: 'NOT NULL constraint added to ProductName' })
  })
})

module.exports = router
