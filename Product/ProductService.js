const db = require('../DBConnection')

const getAll = (req, res) => {
  db.query('SELECT * FROM Product', (err, resu) => {
    if (err) return res.status(500).send(err)
    res.json(resu)
  })
}

const getById = (req, res) => {
  const { id } = req.params
  db.query('SELECT * FROM Product WHERE productID = ?', [id], (err, resu) => {
    if (err) return res.status(500).send(err)
    if (resu.length === 0) return res.status(404).json({ msg: 'Not found' })
    res.json(resu[0])
  })
}

const add = (req, res) => {
  const { name, price, qty, supplier } = req.body
  db.query('SELECT supplierID FROM Supplier WHERE supplierName = ?', [supplier], (err, sup) => {
    if (err) return res.status(500).send(err)
    if (sup.length === 0) return res.status(404).json({ msg: 'Supplier not found' })

    db.query(
      'INSERT INTO Product (productName, price, stockQuantity, supplierID) VALUES (?, ?, ?, ?)',
      [name, price, qty, sup[0].supplierID],
      (err, result) => {
        if (err) return res.status(500).send(err)
        res.status(201).json({ msg: 'Added', id: result.insertId })
      }
    )
  })
}

const updatePrice = (req, res) => {
  const { newPrice, name } = req.body
  db.query('UPDATE Product SET price = ? WHERE productName = ?', [newPrice, name], (err, result) => {
    if (err) return res.status(500).send(err)
    if (result.affectedRows === 0) return res.status(404).json({ msg: 'Not found' })
    res.json({ msg: 'Price updated' })
  })
}

const del = (req, res) => {
  const { name } = req.params
  db.query('DELETE FROM Product WHERE productName = ?', [name], (err, result) => {
    if (err) return res.status(500).send(err)
    if (result.affectedRows === 0) return res.status(404).json({ msg: 'Not found' })
    res.json({ msg: 'Deleted' })
  })
}

const totalSold = (req, res) => {
  db.query(
    `SELECT p.productName, COALESCE(SUM(s.quantitySold),0) AS total
     FROM Product p
     LEFT JOIN Sale s ON p.productID = s.productID
     GROUP BY p.productName`,
    (err, resu) => {
      if (err) return res.status(500).send(err)
      res.json(resu)
    }
  )
}

const highestStock = (req, res) => {
  db.query('SELECT * FROM Product ORDER BY stockQuantity DESC LIMIT 1', (err, resu) => {
    if (err) return res.status(500).send(err)
    res.json(resu[0])
  })
}

const unsold = (req, res) => {
  db.query(
    `SELECT p.productName
     FROM Product p
     LEFT JOIN Sale s ON p.productID = s.productID
     WHERE s.saleID IS NULL`,
    (err, resu) => {
      if (err) return res.status(500).send(err)
      res.json(resu)
    }
  )
}

module.exports = {
  getAll,
  getById,
  add,
  updatePrice,
  del,
  totalSold,
  highestStock,
  unsold
}
