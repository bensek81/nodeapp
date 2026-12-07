1372

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo iterator create2

class MyNumbers:
    def __iter__(self):
    self.a = 1
return self

def __next__(self):
    if self.a <= 20:
    x = self.a
self.a += 1
return x
else :
    raise StopIteration

myclass = MyNumbers()
myiter = iter(myclass)

for x in myiter:
    print(x)

