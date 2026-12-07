184

Mon Oct 11 2021 22:00:19 GMT+0000 (temps universel coordonné)

 How to create a file with a given size in Linux?

dd
if = /dev/zero of = upload_test bs = 1 M count = size_in_megabytes
dd
if = /dev/zero of = upload_test bs = file_size count = 1

