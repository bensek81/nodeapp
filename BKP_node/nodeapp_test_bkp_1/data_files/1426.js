1426

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mongodb query modifier

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

#address greater than S:
    myquery = {
        "address": {
            "$gt": "S"
        }
    }

mydoc = mycol.find(myquery)

for x in mydoc:
    print(x)

