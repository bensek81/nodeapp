1422

Fri Oct 15 2021 11:22:18 GMT+0100 (GMT+01:00)

 python demo mongodb insert many

import pymongo

myclient = pymongo.MongoClient("mongodb://localhost:27017/")
mydb = myclient["mydatabase"]
mycol = mydb["customers"]

mylist = [{
        "name": "Amy",
        "address": "Apple st 652"
    },
    {
        "name": "Hannah",
        "address": "Mountain 21"
    },
    {
        "name": "Michael",
        "address": "Valley 345"
    },
    {
        "name": "Sandy",
        "address": "Ocean blvd 2"
    },
    {
        "name": "Betty",
        "address": "Green Grass 1"
    },
    {
        "name": "Richard",
        "address": "Sky st 331"
    },
    {
        "name": "Susan",
        "address": "One way 98"
    },
    {
        "name": "Vicky",
        "address": "Yellow Garden 2"
    },
    {
        "name": "Ben",
        "address": "Park Lane 38"
    },
    {
        "name": "William",
        "address": "Central st 954"
    },
    {
        "name": "Chuck",
        "address": "Main Road 989"
    },
    {
        "name": "Viola",
        "address": "Sideway 1633"
    }
]

x = mycol.insert_many(mylist)

#print list of the _id values of the inserted documents:

    print(x.inserted_ids)

