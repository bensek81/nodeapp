178

Mon Oct 11 2021 22:00:18 GMT+0000 (temps universel coordonné)

 How to call one shell script from another shell script?

#!/bin/bash  #By Andrei Krasutski  SCRIPT_PATH="/path/to/script.sh"  # Here you execute your script "$SCRIPT_PATH"  # or . "$SCRIPT_PATH"  # or source "$SCRIPT_PATH"  # or bash "$SCRIPT_PATH"  # or eval '"$SCRIPT_PATH"'  # or OUTPUT=$("$SCRIPT_PATH") echo $OUTPUT  # or OUTPUT=`"$SCRIPT_PATH"` echo $OUTPUT  # or ("$SCRIPT_PATH")  # or (exec "$SCRIPT_PATH")

