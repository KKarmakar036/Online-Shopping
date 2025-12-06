const path=require('path')
const multer=require('multer')

// var storage=multer.diskStorage({
//     destination: function (req, files, cb) {
//         cb(null,'uploads/')
//     },
//     filename: function (req, files, cb) {
//         // let ext=path.extname(files.originalname)
//         // cb(null,Date.now() + ext)
//         cb(null, Date.now() + path.extname(files.originalname));
//     }
// });

const storage = multer.diskStorage({
  destination: function (req, files, cb) {
             cb(null,'./uploads')
        },
    filename: function (req, files, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, files.fieldname + "_" + uniqueSuffix + "_" + files.originalname);
        // cb(null,Date.now() + path.extname(files.originalname))
    },
});


const uploadProduct = multer({
     storage: storage,
     fileFilter:function(req,file,callback){
        if(
            file.mimetype =='image/png'||
            file.mimetype =='image/jpg' ||
            file.mimetype == 'image/jpeg'||
            file.mimetype == 'image/svg+xml'
            ){
                callback(null,true)

        }else{
            console.log('selete valid image format');
            callback(null,false)
        }
     },
     limits:{
        fieldSize: 1024 * 1024 * 2
     }
     });
module.exports=uploadProduct
