40

Tue Oct 12 2021 11:27:29 GMT+0000 (temps universel coordonné)

 AttributeError: module 'tensorflow' has no attribute 'GraphDef'

tf.compat.v1.GraphDef() # - > instead of tf.GraphDef() tf.compat.v2.io.gfile.GFile() # - > instead of tf.gfile.GFile()
Eager execution is enabled by
default in version 2. x You can check that by using: tf.executing_eagerly()

