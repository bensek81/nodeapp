1414

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb delete many

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

myquery = {
    "address": {
        "$regex": "^S"
    }
}

x = mycol.delete_many(myquery)

print(x.deleted_count, "documents deleted")

