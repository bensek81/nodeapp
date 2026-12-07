1431

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mongodb update one

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

myquery = {
    "address": "Valley 345"
}
newvalues = {
    "$set": {
        "address": "Canyon 123"
    }
}

mycol.update_one(myquery, newvalues)

#print "customers"
after the update:
    for x in mycol.find():
    print(x)

