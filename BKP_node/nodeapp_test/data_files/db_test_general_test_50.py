==============================
un submit d un form avec ajax en recuperant les val non pas avec serialise  
==============================
$(document).on('submit','#updateForm',function(e){
        e.preventDefault();
         
         var id= $("input[name='id']").val();               
         var title= $("textarea[name='title']").val();               
         var description= $("textarea[name='description']").val(); 

        $.ajax({
        method:"POST",
        url: "update-data.php",
        data:{
          Search: 'Search',
          updateId:id,
          title:title,
          description:description

        },
        success: function(data){ ...  
==============================
50 at  Wed Sep 22 2021 12:22:27 GMT+0100 (GMT+01:00)
==============================
