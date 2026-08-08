from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
orders=[
    {
        "id": 1,
        "customer": "ali",
        "phone": "0345678909876",
        "product": "Shirt",
        "quantity": 2,
        "price": 500,
        "status": "Confirmed",
        "city": "Karachi",
    },
    {
        "id": 2,
        "customer": "ahmed",
        "phone": "0345678909876",
        "product": "Pant",
        "quantity": 1,
        "price": 700,
        "status": "Pending",
        "city": "Lahore",
    }
]
@app.route('/api/orders', methods=['GET'])
def get_orders():
    return jsonify(orders)
@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    for order in orders:
        if order['id'] == order_id:
            return jsonify(order)
    return jsonify({'message': 'Order not found'}), 404
@app.route('/api/orders', methods=['POST'])
def add_order():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Data nahi mili'}), 400
    if not data.get('customer'):
        return jsonify ({'error': 'Customer ka naam chahiye'}), 400
    if not data.get('product'):
        return jsonify({'error': 'Product ka naam chahiye'}), 400
    if not data.get('quantity') or data['quantity'] <=0:
        return jsonify({'error': 'Quantity ka sahi value chahiye'}), 400
    if not data.get('price') or data['price'] <=0:
        return jsonify({'error': 'Price ka sahi value chahiye'}), 400
    new_order = {
        "id": len(orders) + 1,
        "customer": data['customer'],
        "phone": data.get('phone', ''),
        "product": data['product'],
        "quantity": data['quantity'],
        "price": data['price'],
        "status": data.get('status', 'Pending'),
        "city": data.get('city', 'unspecified'),
    }
    orders.append(new_order)
    return jsonify({
        'message': 'Order added successfully',
        'order': new_order
    }), 201
@app.route('/api/orders/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    for i, order in enumerate(orders):
        if order['id'] == order_id:
            orders.pop(i)
            return jsonify({'message': 'Order deleted successfully'})
    return jsonify({'error': 'Order not found'}), 404
@app.route('/')
def home():
    return jsonify({
        'message': 'Seller Manager API',
        'version': '1.0',
        'routes': {
            'GET /api/orders': 'Sab orders lo',
            'POST /api/orders': 'Naya order add karo',
            'GET /api/orders/<id>':'Ek order lo',
            'DELETE /api/orders/<id>':'order delete karo',
        }
    })
if __name__ == '__main__':
    app.run(debug=True)