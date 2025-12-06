const mongoose=require('mongoose')
const moment=require('moment')
const {Schema}=mongoose

const productSchema=new Schema({
    name:{
        type:String,
        required:[true,"Name field is required"],
    },
    price:{
        type:Number,
        required:[true,"price field is required"],
    },
    color:{
        type:[String],
        required:[true,"color field is required"],
    },
    size:{
        type:[String],
        required:[true,"size field is required"],
    },
    deception:{
        type:String,
        required:[true,"deception field is required"],
    },
    photo:{
        type:[String],
        default:'image'
    },
    date:{
        type:String,
        default:Date.now()
    },
    isdelete:{
        type:Boolean,
        default:false
    }

},{timestamps:true,versionKey:0})
productSchema.pre('save',function(next){
    this.date=moment().format('lll')
    next()
});
const productModel=mongoose.model('product',productSchema)
module.exports=productModel
   