const express = require('express')
const router = express.Router()
const service = require('./SupplierService.js')

router.post('/add', service.add)               
router.get('/start', service.getByLetter)     

router.post('/change-contact-type', (req,res) => {
  service.db.query(`ALTER TABLE Supplier MODIFY COLUMN ContactNumber VARCHAR(15)`, (err)=>{
    if(err) return res.status(500).send(err)
    res.json({ msg: 'ContactNumber changed to VARCHAR(15)' })
  })
})

module.exports = router
