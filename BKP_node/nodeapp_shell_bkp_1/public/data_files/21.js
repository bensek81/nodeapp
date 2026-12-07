21

Mon Oct 11 2021 21:59:42 GMT+0000 (temps universel coordonné)

 /bin/bash^M: bad interpreter: No such file or directory

if you cannot run a script called yourScript.sh run the following command in terminal sed - i - e 's/\r$//'
yourScript.sh Then your script should run
#The ^ M is a carriage
return character.Linux uses the line feed character to mark the end of a line, whereas Windows uses the two - character sequence CR LF.Your file has Windows line endings, which is confusing Linux.#remove the cariage character sed - i - e 's/\r$//'
NAME - OF - FILE.sh
dos2unix FILENAME
sed - i - e 's/\r$//'
create_mgw_3shelf_6xIPNI1P.sh

