197

Mon Oct 11 2021 22:00:22 GMT+0000 (temps universel coordonné)

 How to revert uncommitted changes including files and folders?

# If you want to revert the changes only in current working directory git checkout--.# discard anything(note: you have to be in the directory # where all of the changes are located) # or you can use the command on line 9, you can discard anything # on the repo git checkout-- * git checkout--: /  # or if you check the git status message after modifying a file  # there is this command  git restore <file>

