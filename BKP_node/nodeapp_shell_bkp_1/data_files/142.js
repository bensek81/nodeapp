142

Mon Oct 04 2021 19:24:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  add favicon to next js static site  ?

1. Create a / static folder in project root.This will be added to the static
export folder.2. Add favicon file in /static folder. 3.Add _document.js to /pages / folder according to documentation(nextjs.org) or documentation(github.com).4. Add < link rel = "shortcut icon"
href = "/static/favicon.ico" / > to head.5. npm run build && npm run
export

