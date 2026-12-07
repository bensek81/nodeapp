22

Tue Oct 12 2021 11:27:27 GMT+0000 (temps universel coordonné)

 3d plots in python

#import pyplot and Axes3D
import matplotlib.pyplot as plt from mpl_toolkits.mplot3d
import Axes3D #plotting a scatter
for example fig = plt.figure() ax = fig.add_subplot(111, projection = "3d") ax.scatter(xs = data["x"], ys = data["y"], zs = data["z"]) fig
from mpl_toolkits.mplot3d
import Axes3D
import matplotlib.pyplot as plt fig = plt.figure() ax = fig.add_subplot(111, projection = '3d') x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] y = [5, 6, 2, 3, 13, 4, 1, 2, 4, 8] z = [2, 3, 3, 3, 5, 7, 9, 11, 9, 10] ax.scatter(x, y, z, c = 'r', marker = 'o') ax.set_xlabel('X Label') ax.set_ylabel('Y Label') ax.set_zlabel('Z Label') plt.show()
fig = plt.figure() ax = plt.axes(projection = '3d')
from mpl_toolkits
import mplot3d

