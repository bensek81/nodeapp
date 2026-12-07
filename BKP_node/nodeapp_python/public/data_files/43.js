43

Tue Oct 12 2021 11:27:30 GMT+0000 (temps universel coordonné)

 AttributeError: module 'tensorflow' has no attribute 'placeholder'

#replace
import tensorflow as tf by following
import tensorflow.compat.v1 as tf tf.disable_v2_behavior()
import tensorflow.compat.v1 as tf tf.disable_v2_behavior()

