131

Tue Oct 12 2021 12:00:32 GMT+0000 (temps universel coordonné)

 Error: Could not find or load main class -Djava.library.path=.home.hdoop.hadoop-3.3.0.lib.native

Sounds silly, but
if you 've copied .bashrc lines from somewhere check that the quotation marks are like this:     export HADOOP_OPTS="-Djava.library.path=$HADOOP_HOME/lib/native" and not like this     export HADOOP_OPTS=&rdquo;-Djava.library.path=$HADOOP_HOME/lib/native&rdquo;  ...took me some time

