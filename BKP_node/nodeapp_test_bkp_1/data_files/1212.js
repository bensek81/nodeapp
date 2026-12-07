1212

Fri Oct 15 2021 11:21:57 GMT+0100 (GMT+01:00)

 java demo enums loop

enum Level {
    LOW,
    MEDIUM,
    HIGH
}

public class Main {
    public static void main(String[] args) {
        for (Level myVar: Level.values()) {
            System.out.println(myVar);
        }
    }
}

