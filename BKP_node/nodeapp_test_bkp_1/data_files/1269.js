1269

Fri Oct 15 2021 11:22:04 GMT+0100 (GMT+01:00)

 java demo recursion2

public class Main {
    public static void main(String[] args) {
        int result = sum(5, 10);
        System.out.println(result);
    }
    public static int sum(int start, int end) {
        if (end > start) {
            return end + sum(start, end - 1);
        } else {
            return end;
        }
    }
}

