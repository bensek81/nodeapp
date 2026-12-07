179

Tue Oct 12 2021 11:50:15 GMT+0000 (temps universel coordonné)

 How to find the key of the largest value hash?

# short version hash.key(hash.values.max) # longer more flexable version: puts hash.max_by( &: last).first #without the.first you get the key and the value pair as array

