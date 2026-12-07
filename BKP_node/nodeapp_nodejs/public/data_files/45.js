45

Thu Oct 14 2021 19:39:48 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  Node require module

// Use require.main.require to get a module from the root folder.
const Globals = require.main.require("./globals.js");
const YourCustomModule = require("./yourmodule.js");

console.log(YourCustomModule.message);

// --- yourmodule.js ---
module.exports = {
    message: "Hello World!",
    otherData: "Hello Grepper!"
};
npm install--save.. / path / to / mymodule

