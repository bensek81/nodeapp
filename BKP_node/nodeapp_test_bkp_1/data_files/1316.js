1316

Fri Oct 15 2021 11:22:08 GMT+0100 (GMT+01:00)

 python demo camelcase

import camelcase

c = camelcase.CamelCase()

txt = "lorem ipsum dolor sit amet"

print(c.hump(txt))

#This method capitalizes the first letter of each word.

