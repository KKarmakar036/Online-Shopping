const productModel = require("../../model/product");
const UserModel = require("../../model/useLog");
const path=require('path')
const fs=require('fs');
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')


class Admincontroller{
    async authcheckUser(req,res,next){
        if(req.admin){
            //  console.log("after login user", req.user);
             next()
        }else{
             console.log("Error While Auth");
             res.redirect('/admin/')
        }
    }

    async product(req,res){
       try{
        const allproduct=await productModel.find({isdelete:false})
            res.render('admin/product',{
                title:"product",
                product:allproduct,
                massage:req.flash('massage'),
                data:req.admin
            })
       }catch(error){
            console.log(error)
       }
    }
    
    async addproduct (req,res){
        res.render('admin/addproduct',{
            title:'addproduct',
            data:req.admin
        })
    }

    async login (req,res){
        const massage=req.flash('massage')
        res.render('admin/login',{
            title:'login',
            massage,
            data:req.admin,
        })
    }


     //****Creat Producct**** */
     async creatproduct(req,res){
        try{
            const {name,price,deception,color,size}=req.body
            
            const allproduct=new productModel({
                name:name,
                price:price,
                deception:deception,
                color:color,
                size:size,
            });

            if (req.file) {
                allproduct.photo = req.file.path;
            } else if (req.files && req.files.length > 0) {
                allproduct.photo = req.files.map(files => files.path);
            }
            const prodactdata=await allproduct.save()
            if(prodactdata){
                req.flash('massage',"Add Product Susscessfull")
                res.redirect('/admin/product')
            }else{
                res.redirect('/admin/addproduct')
            }
        }catch(error){
            console.log(error)
        }
    }


      //****edit Producct**** */

    async edit(req,res){
       try{
        const id=req.params.id
        const singaleedit=await productModel.findById(id)
        res.render('admin/edit',{
            title:"edit",
            product:singaleedit,
            data:req.admin,
        })
       }catch(error){
        console.log(error)
       }
    }
    
    //****update Producct**** */

    async update(req,res){
        try{
            const id = req.params.id;

            const { name, price, deception, color, size } = req.body;

            const newPhotos = req.files.map(file => path.join('uploads', file.filename));
                
            const product = await productModel.findById(id);
            if (req.files && req.files.length > 0) {
                if (product.photo && product.photo.length > 0) {
                    product.photo.forEach(photo => {
                        fs.unlink(path.join(__dirname, '..', photo), err => {
                            if(err){
                                console.log(`Failed to delete old image ${photo}: ${err}`);
                            }else{
                                console.log(`Old image deleted successfully at path ${photo}`);
                            }
                        });
                    });
                }

                const updatedProduct = await productModel.findByIdAndUpdate(id,{
                    name,price,deception,color,size,photo: newPhotos
                });
    
                if (updatedProduct) {
                    req.flash('message', "Update Successful with new photos");
                    res.redirect('/admin/product');
                } else {
                    req.flash('message', "Update Failed");
                    res.redirect('/admin/edit');
                }
            } else {
                const updatedProduct = await productModel.findByIdAndUpdate(id, {
                    name,price,deception,color,size
                });
                if (updatedProduct) {
                    req.flash('message', "Update Successful without changing photos");
                    res.redirect('/admin/product');
                } else {
                    req.flash('message', "Update Failed");
                    res.redirect('/admin/edit');
                }
            }
        }catch(error){
            console.log(error)
        }
    }
       
    //****Delete Producct**** */
    
    async delete(req,res){
        try{
            const id=req.params.id
            const singleDelete=await productModel.findByIdAndUpdate(id,{isdelete:true})
            if(singleDelete){
                singleDelete.photo.forEach((photo)=>{
                    fs.unlink(photo,(err)=>{
                        if(err){
                            console.log(`Delete all image ${photo}`)
                        }
                    })
                })
            }
            if(singleDelete){
                req.flash('massage','Delete Susscessfull')
                res.redirect('/admin/product')
            }
        }catch(error){
            console.log(error)
        }
    }

     //****Sharch product***** */

    async search(req,res){
        try{
            const searchTerm = req.query.name;

            const product = await productModel.find({ 
                isdelete:false,
                name: { $regex: searchTerm, $options: 'i' }
            });
    
            res.render('admin/search', {
                title:'search',
                data:req.admin, 
                product 
            });
        }catch(error){
            console.log(error)
        }
    }


     //*****USer Login ****** */
     async creatlogin(req,res){
        try{
            const {email,password}=req.body
            if(!(email && password)){
                req.flash('massage',"All input Require !!")
                res.redirect('/admin/')
            }
            const admin=await UserModel.findOne({email})
            if(admin && admin.isadmin ==='admin' && (await bcrypt.compare(password,admin.password))){
                const token=jwt.sign(
                    {
                        name:admin.name,
                        email:admin.email,
                        phone:admin.phone,
                        photo:admin.photo,
                    },
                    process.env.JWT_SECRECT,
                    {expiresIn:"50m"}
                );
                if(token){
                    res.cookie("adminToken",token)
                    return res.redirect('/admin/product')
                }else{
                    console.log('Login Faield')
                }
            }
            req.flash('massage',"Incorrect emai or password !!")
            return res.redirect('/admin/')
        }catch(error){
            console.log(error)
        }
    }

    async logout(req,res){
        try{
            res.clearCookie('adminToken')
            return res.redirect('/admin/')
        }catch(error){
            console.log(error)
        }
    }
  
}
const admincontroller=new Admincontroller()
module.exports=admincontroller