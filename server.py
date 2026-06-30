import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from google.genai import errors

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Assign your structural API token securely
os.environ["GEMINI_API_KEY"] = "AQ.Ab8RN6IqBn52AQ55wAiMiSFUdYf9vmIESAvZQ8Pok8Qlymly-w"

print("🤖 Initializing Gemini Engine...")
client = genai.Client()
chat_session = client.chats.create(model="gemini-2.5-flash")

@app.route("/api/chat", methods=["POST"])
def chat_endpoint():
    data = request.get_json(silent=True) or {}
    user_message = data.get("message", "")

    if not user_message.strip():
        return jsonify({"error": "Message cannot be empty"}), 400

    try:
        response = chat_session.send_message(user_message)
        return jsonify({"reply": response.text})
    except errors.ServerError:
        return jsonify({"reply": "⚠️ Gemini servers are busy. Please try again."}), 503
    except Exception as e:
        return jsonify({"reply": f"⚠️ System error: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)