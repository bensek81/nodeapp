1013

Fri Oct 15 2021 11:21:35 GMT+0100 (GMT+01:00)

js object constructor

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Object Constructors < /h2>

    <
    p id = "demo" > < /p>

    <
    script >
    // Constructor function for Person objects
    function Person(first, last, age, eye) {
        this.firstName = first;
        this.lastName = last;
        this.age = age;
        this.eyeColor = eye;
    }

// Create a Person object
const myFather = new Person("John", "Doe", 50, "blue");

// Display age
document.getElementById("demo").innerHTML =
    "My father is " + myFather.age + "."; <
/script>

<
/body> <
/html>

