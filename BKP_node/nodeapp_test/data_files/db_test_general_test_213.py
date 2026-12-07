==============================
 Eye Icon view in credit card Number Input field  
==============================
<script type="text/javascript">     $(function () {         $(".card-number input[type='password']").keyup(function (event) {             var len = $(this).val().toString().length;             if (len == 4) {                 $(this).next().focus();             }         });          $(".card-number input[type='button']").click(function () {             var number = 0;             $(".card-number input").not("input[type='button']").each(function (index, element) {                 number += $(element).val();             });             alert(number);         });     });    </script>  <!-- ####-####-####-#### --> <div class="card-number" >     <input type="password" value="" maxlength="4" />     <input type="password" value="" maxlength="4" />     <input type="password" value="" maxlength="4" />     <input type="text" value="" maxlength="4" />     <input type="button" value="go" /> </div>
  
==============================
213 at  Mon Oct 11 2021 12:22:18 GMT+0100 (GMT+01:00)
==============================
