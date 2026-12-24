import mysql.connector

# Database connection
try:
    conn = mysql.connector.connect(
        host='localhost',   # or your server IP
        user='root',        # your MySQL username
        password='root',        # your MySQL password
        database='AgriSmart'
    )

    if conn.is_connected():
        print("Connected to MySQL successfully!")

    # Example query
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM User")
    for row in cursor.fetchall():
        print(row)

except mysql.connector.Error as err:
    print(f"Error: {err}")

finally:
    if conn.is_connected():
        cursor.close()
        conn.close()
        print("Connection closed.")
