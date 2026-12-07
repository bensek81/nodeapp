==============================
 frameworks  nodejs  Cannot find namespace 'NodeJS'.  
==============================
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "outDir": "../out-tsc/app",
    "module": "es6",
    "baseUrl": "",
    "types": ["node"] --> ADD THIS
  },
  "exclude": [
    "test.ts",
    "**/*.spec.ts"
  ]
} in tsconfig file which should be:
"module": "commonjs"
  
==============================
19 at  Thu Oct 14 2021 20:39:43 GMT+0100 (GMT+01:00)
==============================
