import database from "../Db/database.js";
const orders = database.orders
const users =  database.users
const products = database.products
const orderItems = database.order_items


//get all the orders + order items + customer who placed the order
export const getAllOrders = (req, res) => {
    // Go through every order
    const allOrders = orders.map((order)=> {

        //customer who placed the order
        const customer = users.find((u) => u.id === order.user_id)

        // Find all items belonging to this order
        const items = orderItems
        .filter((item) => item.order_id === order.id)

        // Find the actual product for each item
        .map((item) => {
            const product = products.find((p) => p.id ===item.product_id)

            // Combine the order item and product information
            return {...item,product }
        })
        // Combine order, customer and items
        return { ...order,customer,items }

    })
     // Send the final response
    return res.json({
        "count": allOrders.length,
        "orders": allOrders
    })
    
}


//get all orders from a specific user + the items
export const customerOrders = (req, res) => {
    //customer id
    const{ id } = req.params
    const customersOrdersOnly = orders.filter((o) => o.user_id === Number(id))
    const allCustomerOrders = customersOrdersOnly.map((order)=> {

        //customer who placed the order
        const customer = users.find((u) => u.id === order.user_id)

        // Find all items belonging to this order
        const items = orderItems
        .filter((item) => item.order_id === order.id)

        // Find the actual product for each item
        .map((item) => {
            const product = products.find((p) => p.id ===item.product_id)

            // Combine the order item and product information
            return {...item,product }
        })
        // Combine order, customer and items
        return { ...order,customer,items }

    })
     // Send the final response
    return res.json({
        "count": allCustomerOrders.length,
        "orders": allCustomerOrders
    })
    
}


//get a single order + items + customer
export const getOneOrder = (req, res) => {
    //order id from the params
    const { id } = req.params
    const order = orders.find((o) => o.id === Number(id))
    const customer =  users.find((u) => u.id === order.user_id)


     // Find all items belonging to this order
        const items = orderItems
        .filter((item) => item.order_id === order.id)

        // Find the actual product for each item
        .map((item) => {
            const product = products.find((p) => p.id ===item.product_id)

            // Combine the order item and product information
            return {...item,product }
        })
        return res.json({
            ...order,
            customer,
            items
        })
}