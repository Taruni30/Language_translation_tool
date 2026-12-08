
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source = data.get("source", "")
        target = data.get("target", "")

        if not text:
            return jsonify({"error": "Please enter some text"}), 400

        if not source or not target:
            return jsonify({"error": "Select both languages"}), 400

        if source == target:
            return jsonify({"translated_text": text})

        url = "https://translate.googleapis.com/translate_a/single"

        params = {
            "client": "gtx",
            "sl": source,
            "tl": target,
            "dt": "t",
            "q": text
        }

        response = requests.get(url, params=params, timeout=20)
        response.raise_for_status()

        result = response.json()

        translated_text = "".join(
            part[0] for part in result[0] if part and part[0]
        )

        return jsonify({"translated_text": translated_text})

    except requests.RequestException:
        return jsonify({"error": "Translation service unavailable"}), 502

    except (ValueError, KeyError, IndexError, TypeError):
        return jsonify({"error": "Translation failed. Try again."}), 500


if __name__ == "__main__":
    app.run(debug=True)
