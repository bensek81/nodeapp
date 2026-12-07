1470

Fri Oct 15 2021 11:22:23 GMT+0100 (GMT+01:00)

 python demo recursion

def tri_recursion(k):
    if (k > 0):
        result = k + tri_recursion(k - 1)
print(result)
else :
    result = 0
return result

print("\n\nRecursion Example Results")
tri_recursion(6)

