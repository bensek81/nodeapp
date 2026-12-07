==============================
express  express validator form data value undefined  
==============================
// working
router.post("/", upload.upload('image').single('categoryLogo'), validate, categoryController);

// not working
router.post("/", validate, upload.upload('image').single('categoryLogo'), categoryController);  
==============================
165 at  Fri Oct 22 2021 12:16:10 GMT+0100 (GMT+01:00)
==============================
