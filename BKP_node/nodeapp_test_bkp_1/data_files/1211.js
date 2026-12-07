1211

Fri Oct 15 2021 11:21:57 GMT+0100 (GMT+01:00)

 java demo enums class

public class Main {
    enum Level {
        LOW,
        MEDIUM,
        HIGH
    }

    public static void main(String[] args) {
        Level myVar = Level.MEDIUM;
        System.out.println(myVar);
    }
}

