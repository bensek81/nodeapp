1429

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mongodb sort2

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

mydoc = mycol.find().sort("name", -1)

for x in mydoc:
    print(x)

