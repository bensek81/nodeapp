==============================
 react native clear cach  
==============================
watchman watch-del-all &&  rm -rf $TMPDIR/react-native-packager-cache-* && rm -rf $TMPDIR/metro-bundler-cache-* &&  rm -rf node_modules/  && npm cache clean --force && npm install &&  npm start -- --reset-cache
npm start -- --reset-cache
watchman watch-del-all && rm -f yarn.lock && rm -rf node_modules && yarn && yarn start --reset-cache 
  
==============================
4009 at  Tue Oct 12 2021 13:32:57 GMT+0100 (GMT+01:00)
==============================
