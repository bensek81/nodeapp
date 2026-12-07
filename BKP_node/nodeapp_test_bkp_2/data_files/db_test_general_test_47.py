==============================
submit un insert form with ajax   
==============================
$(document).on('submit','#userForm',function(e){ //call du submit form

        e.preventDefault();
        
        $.ajax({
        method:"POST",
        url: "php-script.php",
        data:$(this).serialize(),//on serialise toute les valeurs
        success: function(data){
      
        $('#msg').html(data);
        $('#userForm').find('textarea').val('');//remet a vide les champs
        $('#userForm').find('input').val('');
    }})
;});  
==============================
47 at  Wed Sep 22 2021 12:14:09 GMT+0100 (GMT+01:00)
==============================
