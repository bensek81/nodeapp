139

Tue Oct 12 2021 12:00:33 GMT+0000 (temps universel coordonné)

 Exit program Android

public void onBackPressed() {
    moveTaskToBack(true);
    android.os.Process.killProcess(android.os.Process.myPid());
    System.exit(1);
}

