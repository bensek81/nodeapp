1411

Fri Oct 15 2021 11:22:17 GMT+0100 (GMT+01:00)

 python demo mongodb create collection

import pymongo

myclient = pymongo.MongoClient('mongodb://localhost:27017/')

mydb = myclient['mydatabase']

mycol = mydb["customers"]

# collection created!

