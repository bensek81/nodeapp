21

Tue Oct 12 2021 11:36:25 GMT+0000 (temps universel coordonné)

 ('Failed to import pydot. You must `pip install pydot` and install graphviz (https://graphviz.gitlab.io/download/), ', 'for `pydotprint` to work.')

pip install pydot == 1.2 .3
from keras.models
import Sequential from keras.layers
import Dense from keras.utils.vis_utils
import plot_model
import os os.environ["PATH"] += os.pathsep + 'C:/Program Files (x86)/Graphviz2.38/bin/'
model = Sequential() model.add(Dense(2, input_dim = 1, activation = 'relu')) model.add(Dense(1, activation = 'sigmoid')) plot_model(model, to_file = 'model_plot.png', show_shapes = True, show_layer_names = True)
conda uninstall pydot conda uninstall pydotplus conda uninstall graphviz and then conda install pydot conda install pydotplus p.s(graphviz get installed with pydot)

