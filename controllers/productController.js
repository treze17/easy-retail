const Product = require('../models/product')





//rendering the page
const product_get = (req,res)=>{
  res.render('product')
}
const product_cart = (req,res) =>{
  res.render('cart')
}
//Saving this to the db
const product_post = async(req,res) =>{
      console.log('BODY:', req.body);
      console.log('FILE:', req.file);
   try {
    if(!req.file){
      return res.status(400).json({err:'No image uploaded'})
    }
    const product = new Product({...req.body,
        imageUrl:`uploads/${req.file.filename}`})
       await product.save()
      // res.status(200).json({message:'Product saved '})
       res.redirect('/product')
   } catch (error) {
    console.log(error)
      res.status(400).json({err:error.message})
   }
}

const getProduct = async(req,res) =>{
   try {
     const products = await Product.find()
     console.log('Products hit',products.length)
     console.log('First product:',products[0])
    res.render('products',{products})
   } catch (error) {
     res.status(400).json({err:error.message})
   }
}

module.exports = { product_post,product_get,getProduct,product_cart}