176

Tue Oct 12 2021 12:00:37 GMT+0000 (temps universel coordonné)

 How to chage font progrmatically

TextView tv = (TextView) findViewById(R.id.appname);
Typeface face = Typeface.createFromAsset(getAssets(), "fonts/epimodem.ttf");
tv.setTypeface(face);

