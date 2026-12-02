const express = require('express')
const { product_post,product_get,getProduct, product_cart} = require('../controllers/productController')
const upload = require('../utils/multerConfig')
const router = express.Router()
const {requireAuth} = require('../middleware/middleware')

//getting the product page
//router.get('/smoothies',product_get)
router.get('/',getProduct)
router.get('/product',product_get)
router.get('/cart',requireAuth,product_cart)
//save to db
router.post('/product',upload.single('imageUrl'),product_post)

module.exports = router