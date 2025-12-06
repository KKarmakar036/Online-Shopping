const express=require('express')
const apiController = require('../app/controller/apicontroller')
const uploadProduct = require('../app/helper/uploadPhoto')

const Router=express.Router()
//**********User Login Api***************
Router.post('/creatregister',uploadProduct.single('photo'),apiController.creatregister)
Router.get('/uaeralldata',apiController.uaeralldata)
Router.post('/creatlogin',apiController.creatlogin)
Router.get('/creatadmin/:id',apiController.creatadmin)

// ******Product Api ***************/
Router.post('/prodectcreat',uploadProduct.array('photo'),apiController.creatprodect)
Router.get('/alldata',apiController.alldata)
Router.get('/alldata/edit/:id',apiController.edit)
Router.post('/alldata/update/:id',apiController.update)
Router.delete('/alldata/delete/:id',apiController.delete)



module.exports=Router