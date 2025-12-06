const express=require('express')
const path=require('path')
const dotenv=require('dotenv')
const connectDB=require('./app/config/dbcon')
const bodyparser=require('body-parser')
const flash=require('connect-flash')
const session=require('express-session')
const cookieparser=require('cookie-parser')


dotenv.config()
const app=express()
connectDB()

app.set('view engine','ejs')
app.set("views","views")

app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:true}))


app.use(cookieparser())

app.use(flash())
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge : 60000 }
}))

app.use(express.static(path.join(__dirname,'public')))

app.use('/uploads',express.static('uploads'))

const HomeRouter=require('./router/home.Routes')
app.use(HomeRouter)

const Apirouter=require('./router/api.Routes')
app.use('/api',Apirouter)

const AdminRouter=require('./router/admin/admin.Routes')
app.use('/admin',AdminRouter)


const port=process.env.PORT || 3600
app.listen(port,()=>{
    console.log(`Server start http://localhost:${port}`)
})