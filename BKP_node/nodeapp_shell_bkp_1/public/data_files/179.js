179

Mon Oct 11 2021 22:00:18 GMT+0000 (temps universel coordonné)

 How to change git author

# For one commit git commit--amend--author = "Author Name <email@address.com>"
#
for multiple commits git rebase - i B #if you need to edit A, use git rebase - i--root #change the lines
for both C and D from pick to edit #Once the rebase started, it would first pause at C You would git commit--amend--author = "Author Name <email@address.com>"
#Then git rebase--
continue #It would pause again at D #Then you would git commit--amend--author = "Author Name <email@address.com>"
#again git rebase--
continue #The rebase would complete.#Use git push - f #to update your origin with the updated commits.
git commit--amend--author = "Author Name <email@address.com>"--no - edit

