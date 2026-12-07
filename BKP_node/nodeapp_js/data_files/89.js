89

Mon Oct 04 2021 19:24:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  Node Sass could not find a binding for your current environment: Linux 64-bit with Node.js 10.x  ?

npm rebuild node - sass
This usually happens because your environment has changed since running `npm install`.Run `npm rebuild node-sass`
to download the binding
for your current environment.

