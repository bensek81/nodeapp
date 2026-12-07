165

Tue Oct 12 2021 10:39:08 GMT+0000 (temps universel coordonné)

 URL

< a href = "The link goes here" > This is the text that will be displayed < /a>  
Did you also type ' a URL '
because google says 'Search Google or type a URL' ?
    Url stands
for: Uniform Resource Locator with means... & rarr;
A code / tag / something to identify a thing / resource stored somewhere, in a way in with follows a pattern(thats why the "uniform" in the beggining of the sentence): )
let url = 'https://www.example.com?name=n1&name=n2';
let params = (new URL(url)).searchParams;
params.get('name') # => "n1"
params.getAll('name') # => ["n1", "n2"]

