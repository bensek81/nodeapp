92

Mon Oct 11 2021 21:59:58 GMT+0000 (temps universel coordonné)

 Deploy all file and subfolder git cpanel

-- - deployment: tasks: -
    export DEPLOYPATH = /home/ < user_name > /public_html #Add / < sub_folder >
    if required - /bin/cp - r * $DEPLOYPATH

