import base64
import json
import os
import urllib.error
import urllib.parse
import urllib.request

from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

app = Flask(__name__)
CORS(app)


def get_db_connection():
    """Create a MySQL connection from environment variables."""
    return mysql.connector.connect(
        host=os.environ.get('MYSQL_HOST', '127.0.0.1'),
        user=os.environ.get('MYSQL_USER', 'root'),
        password=os.environ.get('MYSQL_PASSWORD', ''),
        database=os.environ.get('MYSQL_DATABASE', 'agrismart_db'),
    )


def twilio_verify_request(endpoint, payload):
    """Send a form-encoded POST request to the Twilio Verify API."""
    account_sid = os.environ.get('TWILIO_ACCOUNT_SID')
    auth_token = os.environ.get('TWILIO_AUTH_TOKEN')
    service_sid = os.environ.get('TWILIO_VERIFY_SERVICE_SID')

    if not all([account_sid, auth_token, service_sid]):
        return None, ('Twilio credentials are not configured on the server.', 503)

    url = f'https://verify.twilio.com/v2/Services/{service_sid}/{endpoint}'
    encoded_body = urllib.parse.urlencode(payload).encode('utf-8')
    credentials = base64.b64encode(f'{account_sid}:{auth_token}'.encode('utf-8')).decode('ascii')

    req = urllib.request.Request(
        url,
        data=encoded_body,
        headers={
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': f'Basic {credentials}',
        },
        method='POST',
    )

    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return json.loads(resp.read().decode('utf-8')), None
    except urllib.error.HTTPError as err:
        detail = err.read().decode('utf-8', errors='replace')
        return None, (f'Twilio request failed: {detail}', err.code)
    except urllib.error.URLError as err:
        return None, (f'Unable to reach Twilio: {err.reason}', 502)


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok'})


@app.route('/get-data', methods=['GET'])
def get_data():
    """Fetch crop records from MySQL."""
    conn = None
    cursor = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute('SELECT * FROM crops;')
        data = cursor.fetchall()
        return jsonify(data)
    except mysql.connector.Error as err:
        return jsonify({'error': str(err)}), 503
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None and conn.is_connected():
            conn.close()


@app.route('/api/send-otp', methods=['POST'])
def send_otp():
    """Initiate SMS OTP verification via Twilio Verify."""
    body = request.get_json(silent=True) or {}
    phone = (body.get('phone') or '').strip()
    if not phone:
        return jsonify({'error': 'Phone number is required.'}), 400

    data, error = twilio_verify_request('Verifications', {'To': phone, 'Channel': 'sms'})
    if error:
        message, status = error
        return jsonify({'error': message}), status
    return jsonify({'status': data.get('status', 'pending')})


@app.route('/api/verify-otp', methods=['POST'])
def verify_otp():
    """Verify an SMS OTP code via Twilio Verify."""
    body = request.get_json(silent=True) or {}
    phone = (body.get('phone') or '').strip()
    code = (body.get('code') or '').strip()
    if not phone or not code:
        return jsonify({'error': 'Phone number and code are required.'}), 400

    data, error = twilio_verify_request('VerificationCheck', {'To': phone, 'Code': code})
    if error:
        message, status = error
        return jsonify({'error': message}), status
    return jsonify({'status': data.get('status', 'denied')})


if __name__ == '__main__':
    port = int(os.environ.get('PORT', '5000'))
    app.run(host='127.0.0.1', port=port)
