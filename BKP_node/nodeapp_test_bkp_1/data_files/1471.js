1471

Fri Oct 15 2021 11:22:23 GMT+0100 (GMT+01:00)

 python demo regex

import re

#Check
if the string starts with "The"
and ends with "Spain":

    txt = "The rain in Spain"
x = re.search("^The.*Spain$", txt)

if x:
    print("YES! We have a match!")
else :
    print("No match")

