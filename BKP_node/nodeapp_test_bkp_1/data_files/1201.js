1201

Fri Oct 15 2021 11:21:55 GMT+0100 (GMT+01:00)

 java demo constructor

// Create a Main class
public class Main {
    int x;

    // Create a class constructor for the Main class
    public Main() {
        x = 5;
    }

    public static void main(String[] args) {
        Main myObj = new Main();
        System.out.println(myObj.x);
    }
}

