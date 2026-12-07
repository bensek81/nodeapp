1336

Mon Oct 04 2021 19:26:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery validation plugin  ?

< script src = "https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.19.2/jquery.validate.min.js" > < /script>

function submitFunction(event) {
    event.preventDefault();
}
$("#form_id").submit(submitFunction);
$("#myform").validate({
    debug: true
});

