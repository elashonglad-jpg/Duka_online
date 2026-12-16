import express, { json } from 'express' //this os a node js framework
import chalk, { Chalk } from 'chalk'
import pool from './Db/db.js';
import dotenv from "dotenv"
dotenv.config()

/*
import productRoute from './Routes/product.routes.js';
import userRoutes from "./Routes/user.routes.js"
import categoryRoutes from "./Routes/category.routes.js"            
import orderRoute from "./Routes/orders.routes.js"*/

//import database from "./Db/database.js"
//console.log(database.users)  

const PORT = process.env.PORT

const app = express();
//middleware
app.use(express.json())//this is an express inbuilt method for reading json date.
/*
app.use("/products", productRoute)
app.use("/users", userRoutes)
app.use("/categories", categoryRoutes)
app.use("/orders", orderRoute) */


//endpoints
//health
app.get("/health", (req, res) =>{
    res.json({status:"ok"})
})




const startSever = async () => {
    try {
        await pool.query("SELECT NOW()");   
        console.log(chalk.green("Postgress connected successfully"))
          
        app.listen(PORT, ()=> {
    console.log(chalk.green("server is running on http://localhost:3001"))
})
    
    } catch (error) {
        console.log(chalk.red(`database connection failed with error: ${error.message}`))

        process.exit(1);    
    
    }
}

startSever()




app.listen(3001, ()=> {
    console.log(chalk.green("server is running on http://localhost:3001"))
})

//httplocalhost:3001/products/add

  


/*
//Mock Database of products
const products = [
    {id: 1, product_name: "A", price: 60, category:"food"},
    {id: 2, product_name: "B", price: 1500, category:"beddings"},
    {id: 3, product_name: "C", price: 500, category:"fashion"}
]
*/

/*
//endpoint that returns all the products
app.get("/all", (req, res) => {
    res.json(products)
} )

//get one product by id
app.get("/products/:id", (req, res) => {
    //const id = req.params.id  you can also use this.
    const { id } = req.params
    console.log(id)

    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({error: "product not found"})
    }

    return res.json(product)
})

//filter products by categoty
app.get("/products", (req, res) =>{
    const { category } = req.query

    const filteredProducts = products.filter((p) => p.category ===category)
    if(filteredProducts.length === 0){
        return res.status(404).json({ error: "no products in this category" })
    }
    res.json(filteredProducts)

})

*/


//CRUD
/**
 * C => CREATE
 * R => READ (FETCHING (app.get))
 * U => UPDATE
 * D => DELETE
 */

/*
//post end => add product to the json
app.post("/add-product", (req, res) =>{
    //product_name, price, category
    const { product_name, price, category} =req.body
    //input validation
    if(!product_name || !price || !category) {
        return res.status(400).json({error: "All fields are required"})
    }
    const newProduct = {
        id: products.length + 1,
        product_name,
        price,
        category
    }
    console.log(newProduct)

    products.push(newProduct)

    res.status(201).json(products)

})

//update endpoint => update a product
app.put("/products/:id", (req, res) => {
    const{id} = req.params
    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        })
    }

    const { product_name } = req.body
    if (!product_name) {
        return res.status(400).json({ error: "product_name is required" })
    }

    product.product_name = product_name
    res.json(products)
})

//delete ndpoint
app.delete("/delete/:id", (req, res) => {
    const { id } = req.params
    const productIndex = products.findIndex((p) => p.id === Number(id))//returns index of that element
    
    const deleteProducts = products.slice(productIndex, 1)
    res.status(200).json({"message":"product deleted sucessfully"})


})

*/

