==============================
 SyntaxError: Cannot use import statement outside a module node js  
==============================
// Note: "import" should generally be used for modules/package projects, otherwise use // "require" // In your NodeJS project's package.json add the following "type" field to allow use of "import": {   "type": "module" }
<script type="module" src="source.js"></script>
  
==============================
263 at  Tue Oct 12 2021 13:26:27 GMT+0100 (GMT+01:00)
==============================
