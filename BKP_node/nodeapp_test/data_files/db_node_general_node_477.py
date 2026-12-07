==============================
 frameworks  nodejs  node import fs  
==============================
import {fs} from 'fs';
import fs from "fs";let myFile = "./myText.txt";
const fs = require("fs");
		
app.all('/test', async (req, res) => {
	try {
		const readData = fs.readFileSync(myFile, 'utf8');
		if (readData) {
			res.send(readData)
		}
	} catch (error) {
		res.send("something is wrong", error)
	}
})  
==============================
477 at  Thu Oct 14 2021 20:40:53 GMT+0100 (GMT+01:00)
==============================
