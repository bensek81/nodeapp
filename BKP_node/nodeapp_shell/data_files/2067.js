2067

Mon Oct 04 2021 19:28:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  vscode file cannot be loaded because running scripts is disabled on this system  ?

// Open VSCode settings.json // At the end of the final entry, add a comma, then add this line: "terminal.integrated.shellArgs.windows": ["-ExecutionPolicy", "Bypass"]
"terminal.integrated.shellArgs.windows": ["-ExecutionPolicy", "Bypass"]

