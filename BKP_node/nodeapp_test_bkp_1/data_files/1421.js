1421

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb insert id

import pymongo

myclient = pymongo.MongoClient('mongodb://localhost:27017/')
mydb = myclient['mydatabase']
mycol = mydb["customers"]

mydict = {
    "name": "Peter",
    "address": "Lowstreet 27"
}

x = mycol.insert_one(mydict)

print(x.inserted_id)

