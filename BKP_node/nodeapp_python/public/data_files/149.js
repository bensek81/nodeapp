149

Tue Oct 12 2021 11:27:41 GMT+0000 (temps universel coordonné)

 Module 'torch' has no 'stack' memberpylint(no-member)

# On VScode: CTRL + Shift + P # Choose "Preferences: Open Settings (JSON)"
# Add this line into JSON file: "python.linting.pylintArgs": ["--generated-members=numpy.* ,torch.*"]

