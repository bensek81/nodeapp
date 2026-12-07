==============================
 post antiforgerytoken jquery  
==============================
@using (Html.BeginForm(null, null, FormMethod.Post, new { id = "__AjaxAntiForgeryForm" })) {     @Html.AntiForgeryToken() }  <div id="myDiv" data-url="@Url.Action("Index", "Home")">     Click me to send an AJAX request to a controller action     decorated with the [ValidateAntiForgeryToken] attribute </div>  <script type="text/javascript">     $('#myDiv').submit(function () {         var form = $('#__AjaxAntiForgeryForm');         var token = $('input[name="__RequestVerificationToken"]', form).val();         $.ajax({             url: $(this).data('url'),             type: 'POST',             data: {                  __RequestVerificationToken: token,                  someValue: 'some value'              },             success: function (result) {                 alert(result.someValue);             }         });         return false;     }); </script>
  
==============================
3868 at  Tue Oct 12 2021 13:32:43 GMT+0100 (GMT+01:00)
==============================
