4

Tue Oct 12 2021 11:36:23 GMT+0000 (temps universel coordonné)

 "convertir python a c ++

import sys total = 0 #cuenta el total de pixeles cont = 0 #cuanta aquellos <= 1 def Leer(archivo): global total global cont f = open(archivo, 'r') while (1): linea = f.readline() linea = linea[: -1] # # # #
if (len(linea) > 0): y = linea.split(";") print(y) total = total + len(y) for i in range(len(y)): if (int(y[i]) <= 1): cont += 1 # # # #
if not linea: break f.close() # # # # Leer("imagen.txt") print(total) while (1): print("1.Cargar Imagen\n 2.Evaluar Imagen\n 3.salir\n") x = int(input("Ingrese una opcion:\n")) if (x == 1): total = 0 cont = 0 print("Cargar Imagen") Leer("imagen.txt") if (x == 2): print("Evaluando imagen") print("TOTAL:" + str(total)) print("CONT:" + str(cont)) p = (cont / total) * 100
if (p >= 50): print("Probabilidad de cobre: ALTA") if (p >= 30 and p < 50): print("Probabilidad de cobre: MEDIA") if (p < 50): print("Probabilidad de cobre: BAJA") if (x == 3): print("adios") sys.exit(0)

