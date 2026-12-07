1282

Fri Oct 15 2021 11:22:05 GMT+0100 (GMT+01:00)

 java demo threads

public class Main extends Thread {
    public static void main(String[] args) {
        Main thread = new Main();
        thread.start();
        System.out.println("This code is outside of the thread");
    }
    public void run() {
        System.out.println("This code is running in a thread");
    }
}

