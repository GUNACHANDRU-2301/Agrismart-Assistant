from flask import Flask, request, jsonify
import mysql.connector
from flask_cors import CORS  # For CORS policy issues

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing

# Database Connection
conn = mysql.connector.connect(
    host='localhost',
    user='root',
    password='your_password',  # Replace with your MySQL password
    database='agrismart_db'    # Replace with your database name
)
cursor = conn.cursor()

# Sample Route to Get Data
@app.route('/get-data', methods=['GET'])
def get_data():
    cursor.execute('SELECT * FROM crops;')  # Adjust table name as per your DB
    data = cursor.fetchall()
    return jsonify(data)

if __name__ == '__main__':
    app.run(port=5000)  # Flask server runs on port 5000
