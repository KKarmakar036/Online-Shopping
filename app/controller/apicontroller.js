const userModel=require('../model/useLog')
const productModel=require('../model/product')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')


class ApiController{
    //**Creat Product** */
    async creatprodect(req,res){
        try{
            const {name,price,deception}=req.body
            const prodactdata=new productModel({
                name:name,
                price:price,
                deception:deception
            })
            if(req.file){
                prodactdata.photo=req.file.path
            }else if (req.files && req.files.length > 0){
                prodactdata.photo=req.files.map(files => files.path)
            }
        
            const allData=await prodactdata.save()
            res.status(201).json({
                massage:"Creat Product",
                product:allData
            })

        }catch(error){
            console.log(error)
        }
    }
    //***Product All Data ****/
    async alldata(req,res){
        try{
            const allproduct=await productModel.find()
            res.status(200).json({
                massage:"All Product",
                total:allproduct.length,
                data:allproduct
            })
        }catch(error){
            console.log(error)
        }
    }

    //****Prodect Edite **** */
    async edit(req,res){
        try{
            const id=req.params.id
            const singleproduct=await productModel.findById(id)
            if(!singleproduct){
                res.status(500).json({
                    massage:"Id not match"
                })
            }else{
                res.status(200).json({
                    massage:"Singale Prodect",
                    product:singleproduct
                })
            }
        }catch(error){
            console.log(error)
        }
    }
    //*****Product Update *****/
    async update(req,res){
        try{
            const id=req.params.id
            const singaleupdate=await productModel.findByIdAndUpdate(id,req.body)
            if(!singaleupdate){
                res.status(500).json({
                    massage:"Id Not match"
                })
            }else{
                res.status(200).json({
                    massage:"Update Susscessfull",
                    product:singaleupdate
                })
            }
        }catch(error){
            console.log(error)
        }
    }
    // ****Product Delete*****/
    async delete(req,res){
        try{
            const id=req.params.id
            const singaledelete=await productModel.findByIdAndUpdate(id,{isdelete:true})
            if(singaledelete){
                res.status(200).json({
                    massage:"Delete Susscessfull"
                })
            }
        }catch(error){
            console.log(error)
        }
    }

    //====userRegister=====
    async creatregister(req,res){
        try{
            const usercreat=userModel({
                name:req.body.name,
                email:req.body.email,
                phone:req.body.phone,
                password:bcrypt.hashSync(req.body.password,bcrypt.genSaltSync(10)),
                photo: req.file ? req.file.path : null,
            })
           
            const result=await usercreat.save()

            res.status(201).json({
                massage:"UserCreat",
                data:result
            })
        }catch(error){
            console.log(error)
        }
    }
    //********User Register All Data ******/
    async uaeralldata(req,res){
        try{
            const alldata=await userModel.find()
            if(alldata){
                res.status(200).json({
                    massage:"All Data",
                    total:alldata.length,
                    data:alldata
                })
            }else{
                res.status(500).json({
                    massage:"No Data Found"
                })
            }
        }catch(error){
            console.log(error)
        }
    }

    // *****User Login Creat *****/
    async creatlogin(req,res){
        try{
            const {email,password}=req.body
            if(!(email && password)){
                res.status(500).json({
                    message:"All Required Field"
                })
            }

            const user=await userModel.findOne({email})

            if(user && (user.isadmin === 'admin') && (await bcrypt.compare(password,user.password))){
                const token=jwt.sign(
                    {
                        name:user.name,
                        email:user.email,
                        phone:user.phone,
                    },
                    process.env.JWT_SECRECT,
                    {expiresIn:"50m"}
                );
                if(token){
                    res.cookie("UserToken",token)
                    return res.status(200).json({
                        massage:"Login Successfull",
                        data:token
                    });
                }else{
                    res.status(500).json({
                        massage:'Login Faild'
                    });
                }
            }
            return res.status(500).json({
                massage:"Incorrect emai or password !!"
            })

        }catch(error){
            console.log(error)
        }
    }

     // *****Creatadmin *****/
    async creatadmin(req,res){
        try{
            const id=req.params.id
            const singaladmin=await userModel.findByIdAndUpdate(id,{isadmin:'admin'})
            if(singaladmin){
                res.status(200).json({
                    massage:"Admin successfully updated",
                })
            }else{
                res.status(500).json({
                    massage: "Admin not found",
                })
            }
        }catch(error){
            console.log(error)
        }
    }
}
const apiController=new ApiController()
module.exports=apiController