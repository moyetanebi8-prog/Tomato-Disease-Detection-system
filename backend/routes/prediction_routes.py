
from flask import Blueprint, jsonify, request

from backend.model.prediction_service import predict_disease


prediction_bp = Blueprint(
    "prediction",
    __name__
)


@prediction_bp.route("/api/predict", methods=["POST"])
def predict():
    """
    Receive a tomato leaf image and return its disease prediction.
    """

    # Check whether an image was submitted.
    if "image" not in request.files:
        return jsonify({
            "status": "error",
            "message": "No image was uploaded."
        }), 400

    image_file = request.files["image"]

    if image_file.filename == "":
        return jsonify({
            "status": "error",
            "message": "Please select an image."
        }), 400

    try:
        # Read the uploaded image.
        image_bytes = image_file.read()

        if not image_bytes:
            return jsonify({
                "status": "error",
                "message": "The uploaded image is empty."
            }), 400

        # Run disease prediction.
        result = predict_disease(image_bytes)

        return jsonify({
            "status": "success",
            "message": "Disease prediction completed successfully.",
            "prediction": result
        }), 200

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception:
        prediction_bp.logger.exception(
            "An unexpected error occurred during prediction."
        )

        return jsonify({
            "status": "error",
            "message": "An internal error occurred during prediction."
        }), 500
