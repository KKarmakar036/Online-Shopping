const mongoose=require('mongoose')
const moment=require('moment')
const {Schema}=mongoose

const UserSchems=new Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"]
    },
    phone:{
        type:Number,
        required:[true,"Phone is required"]
    },
    photo:{
        type:String,
        default:"image"
    },
    isadmin:{
        type:String,
        default:'user'
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    },
    date:{
        type:String,
        default:Date.now()
    }
},{
    timestamps:true,
    versionKey:0
});
UserSchems.pre('save',function(next){
    this.date=moment().format('lll')
    next()
})
const UserModel=mongoose.model('userLog',UserSchems)
module.exports=UserModel