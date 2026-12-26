
import cv2
import numpy as np


IMAGE_SIZE = (128, 128)


def preprocess_image(image_bytes):
    """
    Decode and preprocess an uploaded tomato leaf image
    for the trained CNN model.
    """

    # Convert uploaded bytes into a NumPy array.
    image_array = np.frombuffer(image_bytes, dtype=np.uint8)

    # Decode the image using OpenCV.
    image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if image is None:
        raise ValueError("Invalid or unsupported image file.")

    # Convert BGR to RGB.
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    # Resize to the model's expected dimensions.
    image = cv2.resize(
        image,
        IMAGE_SIZE,
        interpolation=cv2.INTER_AREA
    )

    # Convert to float32 and normalize to [0, 1].
    image = image.astype(np.float32) / 255.0

    # Add batch dimension: (1, 128, 128, 3).
    image = np.expand_dims(image, axis=0)

    return image
