141

Tue Oct 12 2021 10:39:06 GMT+0000 (temps universel coordonné)

 Rendering HTML in variable using Jade

The syntax you need is: !{
    yourJsVariable
}
if you use # {
    yourJsVariable
}
it shows consider it as string, but with!{}
it doesn 't.

