==============================
recuperation des valeurs d un ($this).serialize via ajax  
==============================
 $title     = legal_input($_POST['title']);
 $description = legal_input($_POST['description']);

avec function legal_input($value) {
    //$value = trim($value);
    //$value = stripslashes($value);
    //$value = htmlspecialchars($value);
    $value = addslashes($value);
    return $value;
}  
==============================
51 at  Wed Sep 22 2021 12:24:43 GMT+0100 (GMT+01:00)
==============================
