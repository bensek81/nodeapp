1498

Fri Oct 15 2021 11:22:26 GMT+0100 (GMT+01:00)

 python demo try except2

#The
try block will generate a NameError, because x is not defined:

    try:
    print(x)
except NameError:
    print("Variable x is not defined")
except:
    print("Something else went wrong")

