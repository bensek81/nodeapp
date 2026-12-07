142

Thu Oct 14 2021 19:40:01 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  delete single image by using user id in node js mongodb

// User delete his single image by using user id and image id
const deleteSingleImageByUserId = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.userId, {
                $pull: {
                    images: {
                        _id: req.params.imageId,
                    },
                },
            }, {
                new: true
            }
        );

        //console.log("req params imageId: ", req.params.imageId + images);

        if (!user) {
            return res.status(400).send("User not found");
        }

        await Imageup.findByIdAndDelete(req.params.imageId);

        res.send("Image is deleted successfully!");
        console.log("user user: ", user);
    } catch (err) {
        res.status(500).send("Something went wrong!");
    }
}; // Delete single image
const deleteImage = (req, res) => {
    Imageup.deleteOne({
            _id: req.params.id
        })
        .then(() => {
            res.status(200).json({
                message: "Image deleted successfully!",
            });
        })
        .catch((error) => {
            res.status(400).json({
                error: error,
            });
        });
};

