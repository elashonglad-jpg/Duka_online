import database from "../Db/database.js"
const categories = database.categories
const products = database.products

//get all category
export const getAllCategories =(req, res) => {
    return res.status(200).json(categories)
}

//get one category
export const getOneCategory = (req, res) => {
    //category Id from params
    const { id } = req.params
    const category = categories.find((c) => c.id === Number(id))
    //check the category
    if(!category){
        return res.status(404).json({error: "Category not found!"})
    }
    return res.status(200).json(category)
}

//get one category and produdcts
export const getOneCategoryAndProduct = (req, res) => {
    //category Id from params
    const { id } = req.params
    const category = categories.find((c) => c.id === Number(id))
    //check the category
    if(!category){
        return res.status(404).json({error: "Category not found!"})
    }
    //get the products under that category
    const categoryProducts = products.filter((product) => product.category === category.category_name)

    const categoryProductsObject = {
        category,
        categoryProducts
    }

    return res.status(200).json({ categoryProductsObject})

}
