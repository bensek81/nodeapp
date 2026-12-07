196

Tue Oct 12 2021 11:27:46 GMT+0000 (temps universel coordonné)

 Renaming row value in pandas

#
if the row value in column 'is_blue'
is 1 # Change the row value to 'Yes'
# otherwise change it to 'No'
df['is_blue'] = df['is_blue'].apply(lambda x: 'Yes'
    if (x == 1)
    else 'No') # You can also use mapping to accomplish the same result # Warning: Mapping only works once on the same column creates NaN 's otherwise df['
is_blue '] = df['
is_blue '].map({0: '
No ', 1: '
Yes '})

