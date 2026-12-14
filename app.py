from flask import Flask, render_template
from buttons import button_groups

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html", **button_groups)

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/external_resources")
def external():
    return render_template("external_resources.html")

@app.route("/shortcuts")
def shortcuts():
    return render_template("shortcuts.html")

@app.route("/help")
def helppage():
    return render_template("help.html")    

if __name__=="__main__":
    app.run(debug=True)