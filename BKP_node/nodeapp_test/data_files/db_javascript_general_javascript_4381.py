==============================
 set image src in javascript  
==============================
//change image src document.getElementById('myImageID').src="images/my_other_image.png";
document.getElementById("imageid").src="../template/save.png";
// Pure JavaScript to Create img tag and add attributes manually , var image = document.createElement("img"); var imageParent = document.getElementById("body"); image.id = "id"; image.className = "class"; image.src = searchPic.src;            // image.src = "IMAGE URL/PATH" imageParent.appendChild(image);  // Set src in pic1 document["#pic1"].src = searchPic.src;  // or with getElementById  document.getElementById("pic1").src= searchPic.src;  // jQuery to archive this, $("#pic1").attr("src", searchPic.src); 
<a href='#' onclick='edit()'><img src="../template/edit.png" id="edit-save"/></a>
  
==============================
4381 at  Tue Oct 12 2021 13:33:34 GMT+0100 (GMT+01:00)
==============================
