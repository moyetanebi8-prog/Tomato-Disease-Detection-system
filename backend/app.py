
from flask import Flask, jsonify
from flask_cors import CORS

from backend.routes.prediction_routes import prediction_bp


def create_app():
    app = Flask(__name__)

    # Enable communication with the React frontend.
    CORS(app)

    # Existing API health-check endpoint.
    @app.route("/api/health", methods=["GET"])
    def health_check():
        return jsonify({
            "status": "success",
            "message": "Tomato Disease Detection API is running."
        }), 200

    # Register the disease prediction API.
    app.register_blueprint(prediction_bp)

    return app


app = create_app()


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
