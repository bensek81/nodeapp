184

Tue Oct 12 2021 12:00:38 GMT+0000 (temps universel coordonné)

 How to do press enter to continue in java

System.out.println("Press enter to continue");
try {
    System.in.read();
} catch (Exception e) {}

