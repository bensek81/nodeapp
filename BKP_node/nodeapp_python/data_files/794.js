794

Mon Oct 04 2021 19:25:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to make html input not autofill  ?

< form method = "post"
action = "/post/"
autocomplete = "off" > < !--The entire form has autocomplete disabled.-- > < /form>  <!-- or you turn it off for just one input --> <input type="text" autocomplete="off"> <
    form method = "post"
action = "/form"
autocomplete = "off" > […] < /form> <
    input type = "text"
autoComplete = "off" / >
    someForm.setAttribute("autocomplete", "off");
someFormElm.setAttribute("autocomplete", "off");

