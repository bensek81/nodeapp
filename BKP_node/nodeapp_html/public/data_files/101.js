101

Tue Oct 12 2021 10:39:02 GMT+0000 (temps universel coordonné)

 How to connect your app project with home.html

from flask
import Flask, render_template app = Flask(__name__) @app.route("/") def home(): return render_template("home.html") @app.route("/about) def about():     return render_template("
            about.html ")      if __name__ == "
            __main__ ":     app.run(debug=True)

