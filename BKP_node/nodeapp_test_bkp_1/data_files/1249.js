1249

Fri Oct 15 2021 11:22:02 GMT+0100 (GMT+01:00)

 java demo method param2

public class Main {
    static void myMethod(String fname, int age) {
        System.out.println(fname + " is " + age);
    }

    public static void main(String[] args) {
        myMethod("Liam", 5);
        myMethod("Jenny", 8);
        myMethod("Anja", 31);
    }
}

