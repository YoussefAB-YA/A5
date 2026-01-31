const db = require('../DBConnection')

const add = (req, res) => {
  const { name, contact } = req.body
  const sql = `INSERT INTO Supplier (supplierName, contactNumber) VALUES (?, ?)`

  db.query(sql, [name, contact], (err, result) => {
    if (err) return res.status(500).send(err)
    res.status(201).json({ msg: 'Added', id: result.insertId })
  })
}

const getByLetter = (req, res) => {
  const { start } = req.query
  if (!start) return res.status(400).json({ msg: "'start' query required" })

  const sql = `SELECT * FROM Supplier WHERE supplierName LIKE ?`
  const pattern = start + '%'

  db.query(sql, [pattern], (err, resu) => {
    if (err) return res.status(500).send(err)
    if (resu.length === 0) return res.status(404).json({ msg: 'Not found' })
    res.json(resu)
  })
}

module.exports = { add, getByLetter }
