193

Tue Oct 12 2021 12:00:39 GMT+0000 (temps universel coordonné)

 How to refresh activity without intent in android

finish();
overridePendingTransition(0, 0);
startActivity(getIntent());
overridePendingTransition(0, 0);

