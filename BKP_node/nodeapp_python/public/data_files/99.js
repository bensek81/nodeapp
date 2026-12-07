99

Tue Oct 12 2021 11:27:36 GMT+0000 (temps universel coordonné)

 How to remove all characters after \ character in python?

s = 'abc12321cba'
print(s.replace('a', ''))
Use str.split() to remove everything after a character in a string a_string = "ab-cd"
split_string = a_string.split("-", 1) Split into "ab"
and "cd"
substring = split_string[0] print(substring)
text = input() sep = '...'
stripped = text.split(sep, 1)[0] print(stripped)
sep = '...'
stripped = text.split(sep, 1)[0]
sep = '...'
stripped = text.split(sep, 1)[0]

