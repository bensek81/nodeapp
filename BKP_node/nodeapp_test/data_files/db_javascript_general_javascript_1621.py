==============================
 how to deploy angular site firebase  
==============================
In the terminal: $ ng build --prod $ npm install -g firebase-tools $ firebase login $ firebase init //choose dist/<project-name> as public directory //index.html should not be overwritten $ firebase deploy
{   "hosting": {     "public": "dist/your_application_name",     "ignore": [       "firebase.json",       "**/.*",       "**/node_modules/**"     ],     "rewrites": [       {         "source": "**",         "destination": "/index.html"       }     ]   } }
  
==============================
1621 at  Tue Oct 12 2021 13:28:52 GMT+0100 (GMT+01:00)
==============================
