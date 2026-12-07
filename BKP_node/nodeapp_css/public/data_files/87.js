87

Tue Oct 12 2021 11:50:05 GMT+0000 (temps universel coordonné)

 CKEDITOR PUSH TEXT IN FRONT OF CURSOR

$.fn.insertAtCaret = function(myValue) {
    myValue = myValue.trim();
    CKEDITOR.instances['idofeditor'].insertText(myValue);
};

