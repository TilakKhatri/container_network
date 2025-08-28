from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/')
def home():
    return "Thor here flask server. Backend is alive and worthy"

@app.route('/greet', methods=['POST'])
def greet():
    data = request.get_json()
    name = data.get('name', "Midgardian")
    return jsonify({
        "message": f"Hell0 {name}, this is Thor speaking from the backend"
    })
if __name__ == '__main__':
    app.run(host='0.0.0.0',port=8000)