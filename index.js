const express = require('express')
const app = express()
const port = 3000
const { products } = require('./data/products')

app.use(express.json());

app.use((req, res, next) => {
    req.header("Access-Control-Allow-Origin", "*");
    req.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE");
    req.header("Access-Control-Allow-Headers", "Content-Type");
    next();
})

app.get('/', (req, res) => {
  res.status(200).json({
    message: "hello",
    timestamp: new Date().toISOString(),
    status: "success"
  });
})

app.get('/products', (req, res) => {
  res.status(200).json({
    message: "Productos",
    timestamp: new Date().toISOString(),
    status: "success",
    products: products
  });
})


app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find(product => product.id === parseInt(id));

    if(!product){
        return res.status(404).json({
            message: "Producto no encontrado",
            timestamp: new Date().toISOString(),
            status: "error"
        });
    }

    res.json({
        message: "Producto",
        timestamp: new Date().toISOString(),
        status: "success",
        product: product
    });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
