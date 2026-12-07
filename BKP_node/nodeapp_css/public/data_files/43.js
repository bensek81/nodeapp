43

Tue Oct 12 2021 11:50:01 GMT+0000 (temps universel coordonné)

 à quoi sert clearfix

#conteneur {
    zoom: 1; /* "hasLayout", emp&ecirc;che le d&eacute;passement               des flottants dans IE 6-7 */
}
#conteneur: after {
    content: "";display: table;clear: both;
}

