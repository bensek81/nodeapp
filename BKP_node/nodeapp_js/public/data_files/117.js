117

Tue Oct 12 2021 12:26:12 GMT+0000 (temps universel coordonné)

 How disable button jquery

$("#button").attr("disabled", true);
$("button").prop("disabled", true);
$('.class').prop("disabled", true);
$('#id').prop("disabled", true); // As function const disable = (id) => $(`#${id}`).prop("disabled", true);

