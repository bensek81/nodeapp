1427

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mongodb query regex

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

#address starts with S:
    myquery = {
        "address": {
            "$regex": "^S"
        }
    }

mydoc = mycol.find(myquery)

for x in mydoc:
    print(x)

