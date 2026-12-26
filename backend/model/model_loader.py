
from functools import lru_cache
from pathlib import Path

import tensorflow as tf


# Project root directory
PROJECT_DIR = Path(__file__).resolve().parents[2]

# Selected trained CNN model
MODEL_PATH = (
    PROJECT_DIR
    / "saved_models"
    / "tomato_disease_cnn_controlled.keras"
)


@lru_cache(maxsize=1)
def get_model():
    """
    Load the trained tomato disease CNN model once
    and reuse it for subsequent predictions.
    """

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Trained model not found: {MODEL_PATH}"
        )

    model = tf.keras.models.load_model(
        MODEL_PATH,
        compile=False
    )

    print("Tomato disease CNN model loaded successfully.")

    return model
