1371

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo iterator create

class MyNumbers:
    def __iter__(self):
    self.a = 1
return self

def __next__(self):
    x = self.a
self.a += 1
return x

myclass = MyNumbers()
myiter = iter(myclass)

print(next(myiter))
print(next(myiter))
print(next(myiter))
print(next(myiter))
print(next(myiter))

