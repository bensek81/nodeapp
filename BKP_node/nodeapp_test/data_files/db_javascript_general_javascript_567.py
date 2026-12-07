==============================
 boton de copiar en html y js  
==============================
function copiarAlPortapapeles(id_elemento) {    // Crea un campo de texto "oculto"   var aux = document.createElement("input");    // Asigna el contenido del elemento especificado al valor del campo   aux.setAttribute("value", document.getElementById(id_elemento).innerHTML);    // A&ntilde;ade el campo a la p&aacute;gina   document.body.appendChild(aux);    // Selecciona el contenido del campo   aux.select();    // Copia el texto seleccionado   document.execCommand("copy");    // Elimina el campo de la p&aacute;gina   document.body.removeChild(aux);  }
  
==============================
567 at  Tue Oct 12 2021 13:27:00 GMT+0100 (GMT+01:00)
==============================
