const userModule=require('../model/useLog')
const productModel=require('../model/product')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')


class HomeController{
    async authcheckUser(req,res,next){
        if(req.user){
             next()
        }else{
             console.log("Error While Auth");
             res.redirect('/login')
        }
    }

    async home (req,res){
        res.render('home',{
            title:'home',
            data:req.user,
        })
    }

    async product (req,res){
       try{
        const allproduct=await productModel.find({isdelete:false})
        res.render('product',{
            title:"product",
            product:allproduct,
            massage:req.flash('massage'),
            data:req.user,
        });

       }catch(error){
        console.log(error)
       }
    }
   
    async login (req,res){
        const massage=req.flash('massage')
        res.render('login',{
            title:'login',
            massage,
            data:req.user,
        })
    }
    async register (req,res){
        res.render('register',{
            title:'register',
            data:req.user,
        })
    }

    //****Sharch product***** */

    async search(req,res){
        try{
            const searchTerm = req.query.name;

            const product = await productModel.find({ 
                isdelete:false,
                name: { $regex: searchTerm, $options: 'i' }
            });
    
            res.render('search', {
                title:'search',
                data:req.user, 
                product 
            });
        }catch(error){
            console.log(error)
        }
    }

    async details(req,res){
        try{
            const name=req.params.name
            const p_details=await productModel.findOne({name:name})
            if(p_details){
                res.render('details',{
                    title:"details",
                    data:req.user,
                    product:p_details
                })
            }else{
                res.redirect('/product')
            }
        }catch(error){
            console.log(error)
        }
    }

     //***** User Register ******/
     async creatregister(req,res){
        try{
            const userdata=new userModule({
                name:req.body.name,
                phone:req.body.phone,
                email:req.body.email,
                password:bcrypt.hashSync(req.body.password,bcrypt.genSaltSync(10)),
                photo: req.file ? req.file.path : null,
            })
           
            const result=await userdata.save()
            if(result){
                req.flash("massage", "User Regiseter Successfully...");
                res.redirect('/login')
            }else{
                req.flash("massage", "not added");
                return res.redirect('/register')
            }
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
                res.redirect('/login')
            }
            const user=await userModule.findOne({email})
            if(user && user.isadmin ==='user' && (await bcrypt.compare(password,user.password))){
                const token=jwt.sign(
                    {
                        name:user.name,
                        email:user.email,
                        phone:user.phone,
                        photo:user.photo,
                    },
                    process.env.JWT_SECRECT,
                    {expiresIn:"50m"}
                );
                if(token){
                    res.cookie("userToken",token)
                    return res.redirect('/product')
                }else{
                    console.log('Login Faield')
                }
            }
            req.flash('massage',"Incorrect emai or password !!")
            return res.redirect('/login')
        }catch(error){
            console.log(error)
        }
    }

    async logout(req,res){
        try{
            res.clearCookie('userToken')
            return res.redirect('/login')
        }catch(error){
            console.log(error)
        }
    }
}
const homeController=new HomeController()
module.exports=homeController