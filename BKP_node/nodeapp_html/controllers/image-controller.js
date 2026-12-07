var imageMiddleware = require('../middlewares/image-middleware');
var imageModel = require('../models/image-model');

module.exports = {
    imageUploadForm: function(req, res) {
        res.render('upload-form');
    },
    storeImage: function(req, res) {
        var multer = require('multer');
        var upload = multer({
            storage: imageMiddleware.image.storage(),
            fileFilter: imageMiddleware.image.allowedImage
        }).single('image');
        upload(req, res, function(err) {
            if (err instanceof multer.MulterError) {
                res.send(err);
            } else if (err) {
                res.send(err);
            } else {
                // store image in database
                if (!req.file) { return res.status(400).send('No image file uploaded.'); }
                var imageName = req.file.originalname;
                var inputValues = {
                    image_name: imageName
                }
                // call model
                imageModel.storeImage(inputValues, function(data) {
                    res.render('upload-form', {
                        alertMsg: data
                    })
                })

            }

        })

    },
    displayImage: function(req, res) {
        imageModel.displayImage(function(data) {
            res.render('display-image', {
                imagePath: data
            })
        })

    }
}