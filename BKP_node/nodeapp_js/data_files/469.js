469

Mon Oct 04 2021 19:24:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  document ready without jquery  ?

// jQuery document ready $(document).ready(function() {      });
document.addEventListener("DOMContentLoaded", function(event) { //do work });
            $(function() { //jQuery code here  });
                        document.addEventListener("DOMContentLoaded", function(event) { //we ready baby  });
                                    The.ready() method is typically used with an anonymous
                                    function: $(document).ready(function() { // Handler for .ready() called. });  Which is equivalent to the recommended way of calling: $(function() {   // Handler for .ready() called. });
                                                document.addEventListener("DOMContentLoaded", function(event) { //do work });

