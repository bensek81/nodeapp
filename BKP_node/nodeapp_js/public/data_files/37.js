37

Tue Oct 12 2021 12:26:03 GMT+0000 (temps universel coordonné)

 A class member cannot have the 'const' keyword angular

//Change this... const myVar = 123;  //To this... readonly myVar = 123;
class MyClass {
    readonly myReadOnlyProperty = 1;
    myMethod() {
            console.log(this.myReadOnlyProperty);
            this.myReadOnlyProperty = 5; // error, readonly     } }  new MyClass().myReadOnlyProperty = 5; // error, readonly

