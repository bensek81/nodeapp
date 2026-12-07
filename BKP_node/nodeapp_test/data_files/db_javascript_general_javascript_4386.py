==============================
 set port in react app  
==============================
//in package.json  "start": "react-scripts start" t0 //linux "start": "PORT=3006 react-scripts start" or  "start": "export PORT=3006 react-scripts start" //windows "start": "set PORT=3006 && react-scripts start"  
 "start": "react-scripts start" t0 //linux "start": "PORT=3006 react-scripts start" or  "start": "export PORT=3006 react-scripts start" //windows "start": "set PORT=3006 && react-scripts start"
// Ubuntu / CentOS / RHEL / MacOS environment:  ...   "scripts": {     "start": "PORT=8000 react-app-rewired start",     "build": "react-app-rewired build",     "test": "react-app-rewired test --env=jsdom",     "eject": "react-app-rewired eject"   } ...
  
==============================
4386 at  Tue Oct 12 2021 13:33:34 GMT+0100 (GMT+01:00)
==============================
