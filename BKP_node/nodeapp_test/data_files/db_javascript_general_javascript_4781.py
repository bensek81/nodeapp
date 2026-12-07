==============================
 zoom image on hover  
==============================
.zoom:hover {     transform: scale(1.5); /* (150% zoom - Note: if the zoom is too large, it will go outside of the viewport) */ }
/*Zoom on hover*/  <style> .zoom {   padding: 50px;   background-color: green;   transition: transform .2s; /* Animation */   width: 200px;   height: 200px;   margin: 0 auto; }  .zoom:hover {   transform: scale(1.5); /* (150% zoom)*/ } </style>  <div class="zoom"></div>  /*credits: w3schools.com */
div.image { 	width: 300px; 	height: 200px; 	overflow: hidden; } div.image img { 	width: 100%; 	height: auto; 	/* SCALE */ 	-webkit-transform: scale(1); 	-moz-transform: scale(1); 	-ms-transform: scale(1); 	-o-transform: scale(1); 	transform: scale(1); 	/* VERZ&Ouml;GERUNG */ 	-webkit-transition: all 0.3s linear; 	-moz-transition: all 0.3s linear; 	-ms-transition: all 0.3s linear; 	-o-transition: all 0.3s linear; 	transition: all 0.3s linear; } div.image img:hover { 	-webkit-transform: scale(1.2); 	-moz-transform: scale(1.2); 	-ms-transform: scale(1.2); 	-o-transform: scale(1.2); 	transform: scale(1.2); }
img:hover { transform: scale(1.3); }
.parent:hover .child, .parent:focus .child {   transform: scale(1.2); }
  transform: scale(1.5);
  
==============================
4781 at  Tue Oct 12 2021 13:34:17 GMT+0100 (GMT+01:00)
==============================
