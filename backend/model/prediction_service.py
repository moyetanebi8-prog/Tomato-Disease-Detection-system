
import numpy as np

from backend.model.model_loader import get_model
from backend.image_processing.image_preprocessor import preprocess_image


# Class order must match the training dataset.
CLASS_NAMES = [
    "Bacterial Spot",
    "Early Blight",
    "Healthy",
    "Late Blight",
    "Leaf Mold",
    "Septoria Leaf Spot",
    "Spider Mites",
    "Target Spot",
    "Tomato Mosaic Virus",
    "Tomato Yellow Leaf Curl Virus"
]


def predict_disease(image_bytes):
    """
    Predict the condition of an uploaded tomato leaf image.
    """

    # Prepare the uploaded image.
    processed_image = preprocess_image(image_bytes)

    # Load the trained model.
    model = get_model()

    # Generate prediction probabilities.
    predictions = model.predict(
        processed_image,
        verbose=0
    )

    # Verify that the model returns all 10 classes.
    if predictions.shape != (1, len(CLASS_NAMES)):
        raise ValueError(
            "The model output does not match the expected 10 classes."
        )

    # Find the class with the highest probability.
    predicted_index = int(np.argmax(predictions[0]))

    predicted_disease = CLASS_NAMES[predicted_index]

    confidence = float(predictions[0][predicted_index]) * 100

    return {
        "predicted_disease": predicted_disease,
        "confidence": round(confidence, 2)
    }
