==============================
 Working with TOML in JavaScript  
==============================
/*     This code comes from Vincent Lab     And it has a video version linked here: https://www.youtube.com/watch?v=kdZN9IOfyeE */  // Import dependencies const fs = require("fs"); const toml = require("toml");  // Read a toml file const data = toml.parse(fs.readFileSync("config.toml")); console.dir(data);  // Make a toml file const title = "Cars"; const cars = ["BMW", "Audi", "Tesla"]; fs.writeFileSync("test.toml", `     title = "${title}"     cars = ${JSON.stringify(cars)} `);
  
==============================
298 at  Tue Oct 12 2021 13:26:32 GMT+0100 (GMT+01:00)
==============================
