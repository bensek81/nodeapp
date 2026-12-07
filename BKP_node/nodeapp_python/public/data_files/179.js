179

Tue Oct 12 2021 11:27:45 GMT+0000 (temps universel coordonné)

 Pykkar python

from pykkar
import * #Imports the pykkar package create_world(""
    " ######## #  >   # #      # #      # #      # #      # ######## "
    "") # < --Creates a world
for Pykkar step() #Steps one step forward right() #Turns 90 degrees to right put() #Puts a cone on the next square(up to 9 cones on 1 square) push() #Pushes the box or a cone on the next square forward by 1 square paint() #Paints the square Pykkar is standing on darker is_wall() #returns true or false - is the wall in the way ? is_cone() #returns ture or false - is a cone in the way ? is_box() #returns true or false - is a box on the way ? is_painted() #returns true or false - is the square under Pykkar painted ? get_dirextion() #returns the direction to which pykkar is facing

