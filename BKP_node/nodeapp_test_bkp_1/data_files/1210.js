1210

Fri Oct 15 2021 11:21:56 GMT+0100 (GMT+01:00)

 java demo enums

enum Level {
    LOW,
    MEDIUM,
    HIGH
}

public class Main {
    public static void main(String[] args) {
        Level myVar = Level.MEDIUM;
        System.out.println(myVar);
    }
}

