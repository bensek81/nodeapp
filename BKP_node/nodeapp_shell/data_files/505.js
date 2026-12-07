505

Mon Oct 04 2021 19:24:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  error: requires babel "^7.0.0-0", but was loaded with "6.26.3".  ?

npm install--save - dev "babel-core@^7.0.0-bridge.0"
Looks like you need to install babel - core as the docs suggest: https: //jestjs.io/docs/en/getting-started#using-babel  yarn add --dev babel-jest babel-core@^7.0.0-bridge.0 @babel/core regenerator-runtime

