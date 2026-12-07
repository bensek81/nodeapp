==============================
 frameworks  nodejs  node eslint  
==============================
$ npm install eslint --save-dev
$ ./node_modules/.bin/eslint --init// package.json
"devDependencies": {
    "eslint": "^7.2.0",
	"eslint-plugin-node": "^11.1.0"
}

// .eslintrc.json
{
   "extends": [
      "eslint:recommended",
      "plugin:node/recommended"
   ],
   "parserOptions": {
      // Only ESLint 6.2.0 and later support ES2020.
      "ecmaVersion": 2020
   },
   "rules": {
      "node/exports-style": ["error", "module.exports"],
      "node/file-extension-in-import": ["error", "always"],
      "node/prefer-global/buffer": ["error", "always"],
      "node/prefer-global/console": ["error", "always"],
      "node/prefer-global/process": ["error", "always"],
      "node/prefer-global/url-search-params": ["error", "always"],
      "node/prefer-global/url": ["error", "always"],
      "node/prefer-promises/dns": "error",
      "node/prefer-promises/fs": "error"
   }
}  
==============================
433 at  Thu Oct 14 2021 20:40:48 GMT+0100 (GMT+01:00)
==============================
