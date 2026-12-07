296

Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)

 frameworks  nodejs  how to read a csv file in nodejs

const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const csvWriter = createCsvWriter({
    path: 'out.csv',
    header: [{
            id: 'name',
            title: 'Name'
        },
        {
            id: 'surname',
            title: 'Surname'
        },
        {
            id: 'age',
            title: 'Age'
        },
        {
            id: 'gender',
            title: 'Gender'
        },
    ]
});

const data = [{
    name: 'John',
    surname: 'Snow',
    age: 26,
    gender: 'M'
}, {
    name: 'Clair',
    surname: 'White',
    age: 33,
    gender: 'F',
}, {
    name: 'Fancy',
    surname: 'Brown',
    age: 78,
    gender: 'F'
}];

csvWriter
    .writeRecords(data)
    .then(() => console.log('The CSV file was written successfully'));
const csv = require('csv-parser');
const fs = require('fs');

fs.createReadStream('data.csv')
    .pipe(csv())
    .on('data', (row) => {
        console.log(row);
    })
    .on('end', () => {
        console.log('CSV file successfully processed');
    });
const fs = require('fs')
const csv = require('csv-parser')
const randomWords = require('random-words')
const users = [];

function generateUsername(firstname, surname) {
    return `${firstname[0]}-${surname}`.toLowerCase();
}
fs.createReadStream('input.csv')
    .pipe(csv())
    .on('data', function(row) {
        const username = generateUsername(row.Firstname, row.Surname);
        const password = randomWords(3).join("-");

        const user = {
            username,
            firstname: row.Firstname,
            surname: row.Surname,
            roles: row.Roles,
            password
        }
        users.push(user)
    })
    .on('end', function() {
        console.table(users)
        // TODO: SAVE users data to another file
    })
$ npm i - s csv - parser
$ npm i - s csv - parse

