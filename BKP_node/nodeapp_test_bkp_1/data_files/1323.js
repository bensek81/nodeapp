1323

Fri Oct 15 2021 11:22:09 GMT+0100 (GMT+01:00)

 python demo class6

class Person:
    def __init__(self, name, age):
    self.name = name
self.age = age

def myfunc(self):
    print("Hello my name is " + self.name)

p1 = Person("John", 36)

p1.age = 40

print(p1.age)

