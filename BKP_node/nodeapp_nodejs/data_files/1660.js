1660

Mon Oct 04 2021 19:27:33 GMT+0100 (GMT+01:00)

  code-examples  javascript  npm run shell script  ?

// Step 1 - Permissions $ chmod u+x ./cmd1.sh // Step 2 - Shebang (top of file cmd1.sh) $ #!/usr/bin/env bash // Step 3 - Config "scripts": {   "cmd1": "bash ./cmd1.sh" } // Step 4 - Run $ yarn/npm run cmd1
chmod + x < fileName > . / fileName.# or use - > .bash fileName
include #!/bin/bash(1 st line inside yourfile.sh) to run. / yourfile.sh
if you do not include that line bash yourfile.sh
bash yourfile.sh

