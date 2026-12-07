1281

Fri Oct 15 2021 11:22:05 GMT+0100 (GMT+01:00)

 java demo switch default

public class Main {
    public static void main(String[] args) {
        int day = 4;
        switch (day) {
            case 6:
                System.out.println("Today is Saturday");
                break;
            case 7:
                System.out.println("Today is Sunday");
                break;
            default:
                System.out.println("Looking forward to the Weekend");
        }
    }
}

