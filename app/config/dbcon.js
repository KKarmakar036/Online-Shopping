const mongoose=require('mongoose')

const connectDB=async () => {
    try{
        const conn=await mongoose.connect(process.env.MONGO_URL)
        console.log('Connect Mongoose')
    }catch(error){
        console.log(`Error Mongoose${error}`)
    }
}
module.exports=connectDB