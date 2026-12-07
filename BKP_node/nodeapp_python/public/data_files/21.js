21

Tue Oct 12 2021 11:27:27 GMT+0000 (temps universel coordonné)

 3d pie chart in python

import matplotlib.pyplot as plt labels = ['Python', 'C++', 'Ruby', 'Java'] sizes = [215, 130, 245, 210] # Plot plt.pie(sizes, labels = labels, autopct = '%1.1f%%', shadow = True, startangle = 140) plt.axis('equal') plt.show()

