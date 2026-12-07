138

Mon Oct 04 2021 19:24:11 GMT+0100 (GMT+01:00)

  code-examples  javascript  add bootstrap to angular  ?

npm install bootstrap npm install jquery Add this to angular.json "styles": ["node_modules/bootstrap/dist/css/bootstrap.css", "src/styles.css"], "scripts": ["node_modules/bootstrap/dist/js/bootstrap.js", "node_modules/jquery/dist/jquery.js"]
# From project directory: npm install--save bootstrap npm install--save jquery # Now edit `angular.json`
# Position: `projects -> architect -> build -> options`
# To `styles`, add "node_modules/bootstrap/dist/css/bootstrap.css"
# To `scripts`, # add "node_modules/jquery/dist/jquery.js"
# and also "node_modules/bootstrap/dist/js/bootstrap.js"
# Test with # << div class = "alert alert-primary"
role = "alert" > Bootstrap alert < /div>
@import "~bootstrap/dist/css/bootstrap.css"
"styles": ["./node_modules/bootstrap/dist/css/bootstrap.css", "src/styles.css"],
intstall bootstrap in angular
npm install bootstrap-- -- -- -- -- -- -- -- -- -- --@import "~bootstrap/dist/css/bootstrap.css"
"styles": ["./node_modules/bootstrap/dist/css/bootstrap.css", "src/styles.css"],
npm install bootstrap--save

