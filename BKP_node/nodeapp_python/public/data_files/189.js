189

Tue Oct 12 2021 11:27:46 GMT+0000 (temps universel coordonné)

 Python remove duplicates from list

mylist = ["a", "b", "b", "c", "a"] mylist = sorted(set(mylist)) print(mylist)
mylist = ["a", "b", "a", "c", "c"] mylist = list(dict.fromkeys(mylist)) print(mylist)
# remove duplicate from given_list using list comprehension res = [][res.append(x) for x in given_list
    if x not in res
]
bad_list = ["hi", 1, 2, 2, 3, 5, "hi", "hi"] good_list = list(set(bad_list))
''
' we can convert the list to set and then back to list'
''
a = [1, 1, 2, 3, 4, 5, 6, 6, 7]
''
'b=(list(set(a))) # will have only unique elemenets'
''
# get unique items in list aa with order maintained(python 3.7 and up) list(dict.fromkeys(aa))

