const db = require('../DBConnection')

const add = (req, res) => {
  const { name, qty, date } = req.body

  db.query("SELECT productID FROM Product WHERE productName = ?", [name], (err, prod) => {
    if (err) return res.status(500).send(err)
    if (prod.length === 0) return res.status(404).json({ msg: "Product not found" })

    const pid = prod[0].productID

    db.query("INSERT INTO Sale (productID, quantitySold, saleDate) VALUES (?, ?, ?)", [pid, qty, date], (err, result) => {
      if (err) return res.status(500).send(err)
      res.status(201).json({ msg: "Sale recorded", id: result.insertId })
    })
  })
}

const getAll = (req, res) => {
  const sql = `
    SELECT s.saleID, p.productName, s.quantitySold, s.saleDate
    FROM Sale s
    JOIN Product p ON s.productID = p.productID
    ORDER BY s.saleDate DESC
  `
  db.query(sql, (err, resu) => {
    if (err) return res.status(500).send(err)
    res.json(resu)
  })
}

module.exports = { add, getAll }
