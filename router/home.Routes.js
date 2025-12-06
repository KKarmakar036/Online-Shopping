const express=require('express')
const homeController = require('../app/controller/homeController')
const { AuthCheck } = require('../app/middleware/auth')
const uploadProduct = require('../app/helper/uploadPhoto')


const Router=express.Router()


//**HomeRouter**
Router.get('/',homeController.home)
Router.get('/login',homeController.login)
Router.get('/register',homeController.register)
Router.get('/search',AuthCheck,homeController.authcheckUser,homeController.search)
Router.get('/details/:name',AuthCheck,homeController.authcheckUser,homeController.details)


//***user Login*** */

Router.get('/product',AuthCheck,homeController.authcheckUser,homeController.product)
Router.post('/creatlogin',homeController.creatlogin)
Router.post('/creatregister',uploadProduct.single('photo'),homeController.creatregister)
Router.get('/logout',homeController.logout)


module.exports=Router