45

Tue Oct 12 2021 11:27:30 GMT+0000 (temps universel coordonné)

 AttributeError: module 'tensorflow. api.v2.train' has no attribute 'GradientDescentOptimizer' site:stackoverflow.com

use tf.optimizer.SGD() for tensorflow2 .0
import tensorflow.compat.v1 as tf tf.disable_v2_behavior()

