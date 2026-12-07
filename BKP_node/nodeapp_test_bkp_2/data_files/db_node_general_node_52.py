==============================
 frameworks  nodejs  SyntaxError: Cannot use import statement outside a module node js  
==============================
// Note: "import" should generally be used for modules/package projects, otherwise use
// "require"
// In your NodeJS project's package.json add the following "type" field to allow use of "import":
{
  "type": "module"
}<script type="module" src="source.js"></script>  
==============================
52 at  Thu Oct 14 2021 20:39:49 GMT+0100 (GMT+01:00)
==============================
