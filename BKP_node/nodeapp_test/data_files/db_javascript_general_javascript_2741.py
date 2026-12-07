==============================
 javascript void  
==============================
<!DOCTYPE html> <html>    <head>       <title>Understanding JavaScript void(0)</title>    </head>    <body>       <a href="javascript:void(0);" ondblclick="alert('Click it twice!')">Click me not once, but twice.</a>    </body> </html>
<a href="JavaScript:void(0)">Dead Link</a>
<a href="javascript:void(0)">Link</a> 
The void operator evaluates the given expression and then returns undefined.  The void operator is often used merely to obtain the undefined primitive value, usually using &ldquo;void(0)&rdquo; (which is equivalent to &ldquo;void 0&rdquo;). In these cases, the global variable undefined can be used instead (assuming it has not been assigned to a non-default value).  An explanation is provided here: void operator.  The reason you&rsquo;d want to do this with the href of a link is that normally, a javascript: URL will redirect the browser to a plain text version of the result of evaluating that JavaScript. But if the result is undefined, then the browser stays on the same page. void(0) is just a short and  simple script that evaluates to undefined.
  
==============================
2741 at  Tue Oct 12 2021 13:30:47 GMT+0100 (GMT+01:00)
==============================
