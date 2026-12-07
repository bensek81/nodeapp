==============================
 how to fetch the selected value of dropdown jquery  
==============================
BY LOVE $('#ddlName option:selected').val();
$("select.country").change(function(){   var selectedCountry = $(this).children("option:selected").val();   alert("You have selected the country - " + selectedCountry); });
  
==============================
1649 at  Tue Oct 12 2021 13:28:55 GMT+0100 (GMT+01:00)
==============================
