1418

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb find one

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

x mycol.find_one()

print(x)

