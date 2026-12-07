1301

Fri Oct 15 2021 11:22:07 GMT+0100 (GMT+01:00)

 java demo variables final

public class Main {
    public static void main(String[] args) {
        final int myNum = 15;
        myNum = 20; // will generate an error
        System.out.println(myNum);
    }
}

