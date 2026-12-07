==============================
 vscode file cannot be loaded because running scripts is disabled on this system  
==============================
// Open VSCode settings.json // At the end of the final entry, add a comma, then add this line: "terminal.integrated.shellArgs.windows": ["-ExecutionPolicy", "Bypass"]
"terminal.integrated.shellArgs.windows": ["-ExecutionPolicy", "Bypass"] 
  
==============================
4676 at  Tue Oct 12 2021 13:34:05 GMT+0100 (GMT+01:00)
==============================
