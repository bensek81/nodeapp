52

Thu Oct 14 2021 19:39:49 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  SyntaxError: Cannot use import statement outside a module node js

// Note: "import" should generally be used for modules/package projects, otherwise use
// "require"
// In your NodeJS project's package.json add the following "type" field to allow use of "import":
{
    "type": "module"
} < script type = "module"
src = "source.js" > < /script>

