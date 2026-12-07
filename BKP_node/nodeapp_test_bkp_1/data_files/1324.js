1324

Fri Oct 15 2021 11:22:09 GMT+0100 (GMT+01:00)

 python demo class7

class Person:
    def __init__(self, name, age):
    self.name = name
self.age = age

def myfunc(self):
    print("Hello my name is " + self.name)

p1 = Person("John", 36)

del p1.age

print(p1.age)

