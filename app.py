

from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)


# MAIN NOVEX WEBSITE
@app.route("/")
def home():
    return send_from_directory(".", "novex.html")


# LOAD CSS
@app.route("/css/novex.css")
def load_css():
    return send_from_directory(".", "novex.css")


# LOAD JAVASCRIPT
@app.route("/script.js")
def load_js():
    return send_from_directory(".", "script.js")


# RECEIPT PAGE
@app.route("/receipt")
def receipt():
    return send_from_directory(app.root_path, "receipt.html")


# BILL CALCULATION
@app.route("/calculate", methods=["POST"])
def calculate():

    data = request.json

    customer = data["customer"]
    items = data["items"]
    membership = data["membership"].lower()

    subtotal = 0

    for item in items:
        price = float(item["price"])
        quantity = int(item["quantity"])

        subtotal += price * quantity

    discount_rate = 0

    if subtotal >= 2000:

        if membership == "silver":
            discount_rate = 0.05

        elif membership == "gold":
            discount_rate = 0.10

        elif membership == "platinum":
            discount_rate = 0.20

    discount = subtotal * discount_rate
    final_amount = subtotal - discount

    return jsonify({
        "customer": customer,
        "items": items,
        "membership": membership,
        "subtotal": subtotal,
        "discount": discount,
        "final_amount": final_amount,
        "message": "NOVEX BILL GENERATED SUCCESSFULLY!"
    })


if __name__ == "__main__":
    app.run(debug=False)
 
