1415

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb delete one

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

myquery = {
    "address": "Mountain 21"
}

mycol.delete_one(myquery)


#print the customers collection after the deletion:
    for x in mycol.find():
    print(x)

