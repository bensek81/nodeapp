80

Tue Oct 12 2021 11:27:34 GMT+0000 (temps universel coordonné)

 Given an integer, , and space-separated integers as input, create a tuple, , of those integers. Then compute and print the result of .

n = int(input()) integer_list = tuple(map(int, input().split())) print(hash(integer_list)) #Return the hash value of the object(
    if it has one).Hash values are integers.#They are used to quickly compare #dictionary keys during a dictionary lookup.
n = int(input()) elements = map(int, input().split()) t = tuple(elements) print(hash(t))

