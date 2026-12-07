121

Tue Oct 12 2021 10:39:04 GMT+0000 (temps universel coordonné)

 Jinja Inheritance Sample

< !DOCTYPE html > < html lang = "en" > < head > {
    % block head %
} < link rel = "stylesheet"
href = "style.css" / > < title > {
    % block title %
} {
    % endblock %
} - My Webpage < /title>     {% endblock %} </head > < body > < div id = "content" > {
    % block content %
} {
    % endblock %
} < /div>     <div id="footer">         {% block footer %}         &copy; Copyright 2008 by <a href="http:/ / domain.invalid / ">you</a>.         {% endblock %}     </div> </body> </html>  {
    % extends "base.html" %
} {
    % block title %
}
Index {
    % endblock %
} {
    % block head %
} {
    {
        super()
    }
} < style type = "text/css" > .important {
        color: #336699; }     </style> {% endblock %} {% block content %}     <h1>Index</h1>     <p class= "important" > Welcome to my awesome homepage. < /p> {% endblock %}  {
            % extends "layout.html" %
        } {
            % block title %
        }
        Index {
            % endblock %
        } {
            % block head %
        } {
            {
                super()
            }
        } < style type = "text/css" > .important {
            color: #336699; }   </style> {% endblock %} {% block content %}   <h1>Index</h1>   <p class= "important" > Welcome on my awesome homepage. {
                % endblock %
            }

