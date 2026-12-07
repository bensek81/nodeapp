==============================
 delete node modules from multiple projects  
==============================
FOR /d /r . %d in (node_modules) DO @IF EXIST "%d" rd /s /q "%d"
  
==============================
949 at  Tue Oct 12 2021 13:27:41 GMT+0100 (GMT+01:00)
==============================
