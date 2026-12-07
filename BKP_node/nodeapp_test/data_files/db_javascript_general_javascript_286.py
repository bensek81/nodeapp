==============================
 Unterminated quote at columns 0-8 ['MM-yyyy] in expression ['MM-yyyy]  
==============================
<!--ng-show expects expression while {{ }} is just shortcut for ng-bind directive. In your case --> <p ng-show="enabled('http://ballentines.herokuapp.com/' + finalist.slug + '.html') === 'novote'">Not voted</p>
  
==============================
286 at  Tue Oct 12 2021 13:26:31 GMT+0100 (GMT+01:00)
==============================
