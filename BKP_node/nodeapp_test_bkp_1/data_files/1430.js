1430

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mongodb update many

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

myquery = {
    "address": {
        "$regex": "^S"
    }
}

newvalues = {
    "$set": {
        "name": "Minnie"
    }
}

x = mycol.update_many(myquery, newvalues)

print(x.modified_count, "documents updated.")

