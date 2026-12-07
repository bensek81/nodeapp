120

Tue Oct 12 2021 11:36:36 GMT+0000 (temps universel coordonné)

 C++ class

#include <iostream>      using namespace std;  class Foo  {    public:    Foo ( )    {       cout << "constructor Foo\n";    }                };  class Bar  {    public:    Bar ( Foo )    {       cout << "constructor Bar\n";    } };  int main() {    /* 1 */ Foo* foo1 = new Foo ();    /* 2 */ Foo* foo2 = new Foo;    /* 3 */ Foo foo3;    /* 4 */ Foo foo4 = Foo::Foo();     /* 5 */ Bar* bar1 = new Bar ( *new Foo() );    /* 6 */ Bar* bar2 = new Bar ( *new Foo );    /* 7 */ Bar* bar3 = new Bar ( Foo foo5 );    /* 8 */ Bar* bar3 = new Bar ( Foo::Foo() );     return 1; }

class Rectangle {
    int width, height;
    public: void set_values(int, int);
    int area() {
        return width * height;
    }
};
void Rectangle::set_values(int x, int y) {
    width = x;
    height = y;
}
class Exemple {
    private: /* data */ public: Exemple(); //Constructor   	~Exemple(); //Destructor };
    #include <iostream>  using namespace std;  class Box {    public:       double length;         // Length of a box       double breadth;        // Breadth of a box       double height;         // Height of a box        // Member functions declaration       double getVolume(void);       void setLength( double len );       void setBreadth( double bre );       void setHeight( double hei ); };  // Member functions definitions double Box::getVolume(void) {    return length * breadth * height; }  void Box::setLength( double len ) {    length = len; } void Box::setBreadth( double bre ) {    breadth = bre; } void Box::setHeight( double hei ) {    height = hei; }  // Main function for the program int main() {    Box Box1;                // Declare Box1 of type Box    Box Box2;                // Declare Box2 of type Box    double volume = 0.0;     // Store the volume of a box here      // box 1 specification    Box1.setLength(6.0);     Box1.setBreadth(7.0);     Box1.setHeight(5.0);     // box 2 specification    Box2.setLength(12.0);     Box2.setBreadth(13.0);     Box2.setHeight(10.0);     // volume of box 1    volume = Box1.getVolume();    cout << "Volume of Box1 : " << volume <<endl;     // volume of box 2    volume = Box2.getVolume();    cout << "Volume of Box2 : " << volume <<endl;    return 0; }

    class Personnage {}; // N'oubliez pas le point-virgule &agrave; la fin ! 
    class MyClass { // The class   public:                // Access specifier     int myNum;        //    Attribute (int variable)     string myString;  //    Attribute (string variable) };

