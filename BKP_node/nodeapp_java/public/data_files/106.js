106

Tue Oct 12 2021 12:00:30 GMT+0000 (temps universel coordonné)

 Convert char array to string in java

String str = "example";
char[] ch = str.toCharArray();
char c = 'a';
String s = Character.toString(c); //s == "a"
char[] a = {
    'h',
    'e',
    'l',
    'l',
    'o',
    ' ',
    'w',
    'o',
    'r',
    'l',
    'd'
};
String str = new String(a);
char[] arr = {
    'p',
    " ",
    'q',
    'r',
    's'
};
String str = String.valueOf(arr);
System.out.println(str); //"p qrs"
// java convert array of char to string public class CharArrayToString {    public static void main(String[] args)    {       char[] charArray = new char[]{'F','l','o','w','e','r','B','r','a','c','k','e','t','s'};       String str = new String(charArray);       System.out.println(str);    } }
String string = String.valueOf(a);

