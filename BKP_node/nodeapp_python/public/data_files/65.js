65

Tue Oct 12 2021 11:27:32 GMT+0000 (temps universel coordonné)

 Directly changing the fonts in the plotting file

from matplotlib
import rc font = {
    'size': 16
}
matplotlib.rc('font', ** font) # change font matplotlib.rcParams['font.sans-serif'] = "Arial"
matplotlib.rcParams['font.family'] = "sans-serif"

