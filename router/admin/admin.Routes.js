const express=require('express')
const admincontroller = require('../../app/controller/admin/adminController')
const uploadProduct = require('../../app/helper/uploadPhoto')
const { AuthCheck } = require('../../app/middleware/adminauth')

const Router=express.Router()



//***admin page*** */

Router.get('/',admincontroller.login)
Router.post('/creatlogin',admincontroller.creatlogin)
Router.get('/logout',admincontroller.logout)

//***product creact*** */
Router.get('/product',AuthCheck,admincontroller.authcheckUser,admincontroller.product)
Router.get('/addproduct',AuthCheck,admincontroller.authcheckUser,admincontroller.addproduct)

Router.post('/creatproduct',uploadProduct.array('photo'),admincontroller.creatproduct)
Router.get('/edit/:id',AuthCheck,admincontroller.authcheckUser,admincontroller.edit)
Router.post('/update/:id',uploadProduct.array('photo'),admincontroller.update)
Router.get('/delete/:id',admincontroller.delete)
Router.get('/search',AuthCheck,admincontroller.authcheckUser,admincontroller.search)




module.exports=Router
