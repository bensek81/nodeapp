==============================
 jquery serialize  
==============================
var datastring = $("#contactForm").serialize(); $.ajax({     type: "POST",     url: "your url.php",     data: datastring,     dataType: "json",     success: function(data) {         //var obj = jQuery.parseJSON(data); if the dataType is not specified as json uncomment this         // do what ever you want with the server response     },     error: function() {         alert('error handling here');     } });
$(function(){   $('form').on('submit', function(e){     e.preventDefault();     $(this).serializeObject().done(function(o){       if(window.console) console.log(o);       var j = JSON.stringify(o);       alert(j);       //window.open("data:image/png;base64," + o.userfile.data);     });   }); });
$.fn.serializeObject = function() {    var o = {};    var a = this.serializeArray();    $.each(a, function() {        if (o[this.name]) {            if (!o[this.name].push) {                o[this.name] = [o[this.name]];            }            o[this.name].push(this.value || '');        } else {            o[this.name] = this.value || '';        }    });    return o; };
  
==============================
3042 at  Tue Oct 12 2021 13:31:18 GMT+0100 (GMT+01:00)
==============================
