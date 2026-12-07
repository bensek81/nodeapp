==============================
 javascript create svg  
==============================
// create svg element const svg1 = document. createElementNS("http://www.w3.org/2000/svg", "svg"); svg1. setAttribute ("width", "100" ); svg1. setAttribute ("height", "100" );  // create a shape const cir1 = document. createElementNS("http://www.w3.org/2000/svg", "circle"); cir1.setAttribute("cx", 0 ); cir1.setAttribute("cy", 0 ); cir1.setAttribute("r", 50);  // attach the shape to svg svg1 . appendChild ( cir1 );  // attach the svg to a element on page document. getElementById ('x77738'). appendChild ( svg1 );
<svg viewBox="0 0 100 100">      <circle cx="50" cy="50" r="50" />      <script>     document.querySelector('circle').addEventListener('click', e => {       e.target.style.fill = "red";     });   </script>    </svg>
// SVG.js var draw = SVG().addTo('#drawing')   , rect = draw.rect(100, 100).fill('#f06')
  
==============================
2191 at  Tue Oct 12 2021 13:29:50 GMT+0100 (GMT+01:00)
==============================
