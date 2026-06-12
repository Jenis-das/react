from flask import Flask, request, json
from flask import make_response, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS




server = Flask(__name__)

server.config['SQLALCHEMY_DATABASE_URI'] = "sqlite:///PRODUCT.db"
server.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(server)
CORS(server)

class PRODUCT(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    productName = db.Column(db.String(100), nullable = False)
    productDetails = db.Column(db.Text, nullable = False)
    def to_dict(self):
        return {
            "id": self.id,
            "productName": self.productName,
            "productDetails": self.productDetails
        }

@server.route("/product", methods = ["POST", "GET"])
def productInsert():
    if request.method == "POST":
        product = request.get_json()
        product_name = product.get("productName")
        product_details = product.get("productDetails")
        if product_name is None or product_details is None:
            return jsonify({"status" : "error", "details" : "data not found"})
        
        try:
            new_product = PRODUCT(
                productName = product_name, 
                productDetails = product_details
            )
            db.session.add(new_product)
            db.session.commit()
            return jsonify({"status" : "success", "details": "product added"})
        except Exception as e:
            db.session.rollback()
            return jsonify({"status" : "error", "details" : str(e)})
    try:
        all_product_list = PRODUCT.query.all()
        print(str(all_product_list))
        data = [product.to_dict() for product in all_product_list]
        return jsonify({"status": "success", "product" : data})
    except Exception as e:
        return jsonify({"status" : "error", "details" : str(e)})



@server.route("/clear-data")
def clearData():
    try:
        db.session.query(PRODUCT).delete()
        db.session.commit()
        return jsonify({"status": "success", "details": "deleted all products" })
    except Exception as e:
        return jsonify({"status" : "error", "details" : str(e)})



if __name__ == "__main__":
    with server.app_context():
        db.create_all()
    server.run(debug=True)