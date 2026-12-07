1200

Fri Oct 15 2021 11:21:55 GMT+0100 (GMT+01:00)

 java demo class multi obj

public class Main {
    int x = 5;

    public static void main(String[] args) {
        Main myObj1 = new Main();
        Main myObj2 = new Main();
        System.out.println(myObj1.x);
        System.out.println(myObj2.x);
    }
}

