1420

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb insert

import pymongo

myclient = pymongo.MongoClient('mongodb://localhost:27017/')
mydb = myclient['mydatabase']
mycol = mydb["customers"]

mydict = {
    "name": "John",
    "address": "Highway 37"
}

x = mycol.insert_one(mydict)

print(x)

