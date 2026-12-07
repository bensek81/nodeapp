==============================
 jquery set value by id  
==============================
  $("#myID").val("newValue");
   <?= $this->Form->input('number_six', array(      'label' => false,      'class' => 'form-control number_six',      'maxlength' => "1" ,      'oninput' => "this.value=this.value.replace(/[^0-9]/g,'');"    ));?>  $(".number_six").val("");
  
==============================
3055 at  Tue Oct 12 2021 13:31:19 GMT+0100 (GMT+01:00)
==============================
