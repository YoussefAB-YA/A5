const express = require('express');
const app = express();
const productRouter=require('./Product/ProductControll.js')
const supplierRouter = require('./Supplier/supplierControll.js')
const salerRouter=require('./Sales/SaleControll.js')

app.use(express.json())  
app.use('/Product', productRouter)
app.use('/Sales', salerRouter)
app.use('/Supplier', supplierRouter)

app.listen(3000,()=>{
    console.log("Connection")
})