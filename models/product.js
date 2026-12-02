const mongoose = require('mongoose')
const { type } = require('node:os')

const productSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    imageUrl:{
        type:String
    },
    category:{
        type:String
    },
    stock:{
        type:Number,
        default:0
    }    

},{ timestamps:true

})

const PRODUCT = mongoose.model('product',productSchema)

module.exports = PRODUCT

