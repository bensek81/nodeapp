129

Thu Oct 14 2021 19:39:59 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  csv to json nodejs

// npm install --save csvtojson@latest
const csv = require("csvtojson");
const request = require('request');
// Convert a csv file with csvtojson
csv().fromStream(request.get('https://fileas.csv))
            .then(function(jsonArrayObj) {
                //when parse finished, result will be emitted here.
                console.log(jsonArrayObj);
            }) // Install
            npm i csvtojson

            // From CSV File to JSON Array
            /** csv file
            a,b,c
            1,2,3
            4,5,6
            */
            const csvFilePath = '<path to csv file>'
            const csv = require('csvtojson')
            csv()
            .fromFile(csvFilePath)
            .then((jsonObj) => {
                console.log(jsonObj);
                /**
                 * [
                 * 	{a:"1", b:"2", c:"3"},
                 * 	{a:"4", b:"5". c:"6"}
                 * ]
                 */
            }) const {
                Parser
            } = require('json2csv');

            const myCars = [{
                "car": "Audi",
                "price": 40000,
                "color": "blue"
            }, {
                "car": "BMW",
                "price": 35000,
                "color": "black"
            }, {
                "car": "Porsche",
                "price": 60000,
                "color": "green"
            }];

            const json2csvParser = new Parser();
            const csv = json2csvParser.parse(myCars);

            console.log(csv);

