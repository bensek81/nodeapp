const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const readline = require('readline');

var filename = 'bootstrap_try_w3_links.txt';

async function processLineByLine(filename) {
  const fileStream = fs.createReadStream(require('path').join(__dirname, filename));

  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.

  for await (const line of rl) {
    // Each line` in input.txt will be successively available here as `line`.
    console.log('line');
    console.dir(line);
    Glob_links(line);

    //console.log(`Line from file: ${line}`);
  }

}

processLineByLine(filename);

//url ="tryit.asp?filename=trybs_form_textarea&stacked=h";
//Glob_links(url);

function Glob_links(url)
{

var href = 'https://www.w3schools.com/bootstrap/'+url;

var value = url;

var new_value = value.replace(/\//gi, "__");
    new_value = new_value.replace(/\+/gi, '_');

var txt = new_value + '__?'; 
var dir = '/bootstrap_w3s_q_r/';
var new_filename = new_value + '.txt';
console.log('txt');
console.dir(txt);
console.log('new_value');
console.dir(new_value);
console.log('new_filename');
console.dir(new_filename);

try
{
    fs.mkdirSync(__dirname + dir, { recursive: true }); fs.appendFileSync(__dirname + dir + new_filename, txt);
}
catch (err) 
{
    if (err.code === 'ENOENT') 
    {
        console.log('File not found!');
    } 
    else 
    {
      fs.appendFileSync(__dirname+dir+'__LOG__ERR__.txt', err);   
      return true;
    }
}

fs.mkdirSync(__dirname + dir, { recursive: true }); fs.appendFileSync(__dirname + dir + new_filename, '\n');

try
{
    fetchData(href).then((res) => {
    if (!res || !res.data) return;

    const html = res.data;
    const $ = cheerio.load(html);
    const statsTable = $('textarea#textareaCode');

    statsTable.each(function() {
        let textarea = $(this).text();
        console.log('textarea');
        try
        {
            fs.mkdirSync(__dirname + dir, { recursive: true }); fs.appendFileSync(__dirname + dir + new_filename, textarea);
        }
        catch (err) 
        {
            if (err.code === 'ENOENT') 
            {
                console.log('File not found!');
            } 
            else 
            {
              fs.appendFileSync(__dirname+dir+'__LOG__ERR__.txt', err);                  
              return true;
            }
        }

        console.log(textarea);
    }); /*fin statsTable*/

    })/*fin fetchData treatement*/

}
catch
{
    textarea ='_no_response_';

    fs.writeFileSync(__dirname+dir+new_filename, textarea);
  
}

}/* fin Glob_links*/


async function fetchData(url) {
    console.log("Crawling data...")
    // make http call to url
    let response = await axios(url).catch((err) => console.log(err));

    if (!response || response.status !== 200) {
        console.log("Error occurred while fetching data");
        return;
    }
    return response;
}

