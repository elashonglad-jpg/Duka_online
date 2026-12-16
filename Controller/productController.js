import database from "../Db/database.js"
//console.log(database.products)

const products = database.products
//console.log(products)

/*const users = database.users
console.log(users)*/

/*const categories = database.categories
console.log(categories)*/



/* //Mock Database of products
const products = [
    {id: 1, product_name: "A", price: 60, category:"food"},
    {id: 2, product_name: "B", price: 1500, category:"beddings"},
    {id: 3, product_name: "C", price: 500, category:"fashion"}
]*/

//endpoint that returns all the products
export const getAllproducts = (req, res) => {
    return res.json(products)
} 

//get one product by id
export const getOneProduct = (req, res) => {
     //const id = req.params.id  you can also use this.
    const { id } = req.params
    console.log(id)

    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({error: "product not found"})
    }

    return res.json(product)
}


//filter products by categoty
export const filteredProductsByCategory = (req, res) => {
     const { category } = req.query

    const filteredProducts = products.filter((p) => p.category ===category)
    if(filteredProducts.length === 0){
        return res.status(404).json({ error: "no products in this category" })
    }
    return res.json(filteredProducts)

}


//post end => add product to the json
export const addProducts = (req, res) => {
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

    return res.status(201).json(products)
}

//updating a product
export const updateProduct = (req, res) => {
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
    return res.json(products)
}
//deleting a product
export const deleteProduct = (req, res) =>{
    const { id } = req.params
    const productIndex = products.findIndex((p) => p.id === Number(id))//returns index of that element
    
    const deletedProduct = products.slice(productIndex, 1)

    return res.json({
        "message":"product deleted sucessfully",
        product: deletedProduct[0]

    })

}