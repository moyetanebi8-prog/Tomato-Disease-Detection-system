
import json
from pathlib import Path

import tensorflow as tf

from load_dataset import load_datasets
from build_model import build_cnn_model


# ==========================================
# 1. PROJECT CONFIGURATION
# ==========================================

PROJECT_DIR = Path(__file__).resolve().parent.parent

CLASS_WEIGHTS_FILE = PROJECT_DIR / "training" / "class_weights.json"

MODEL_DIR = PROJECT_DIR / "saved_models"

MODEL_PATH = MODEL_DIR / "tomato_disease_cnn_improved.keras"

EPOCHS = 40
LEARNING_RATE = 0.0005


# ==========================================
# 2. LOAD CLASS WEIGHTS
# ==========================================

def load_class_weights(class_names):

    print("\nLoading class weights...")

    with open(CLASS_WEIGHTS_FILE, "r", encoding="utf-8") as file:
        class_weights = json.load(file)

    if set(class_weights.keys()) != set(class_names):
        raise ValueError(
            "Class names in class_weights.json do not "
            "match the dataset class names."
        )

    class_weight_by_index = {
        class_names.index(class_name): weight
        for class_name, weight in class_weights.items()
    }

    print("Class weights loaded successfully.")

    return class_weight_by_index


# ==========================================
# 3. CREATE TRAINING CALLBACKS
# ==========================================

def create_callbacks():

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    if MODEL_PATH.exists():
        raise FileExistsError(
            f"Improved model already exists: {MODEL_PATH}\n"
            "Rename or back up the existing model before "
            "starting another experiment."
        )

    early_stopping = tf.keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=7,
        restore_best_weights=True,
        verbose=1
    )

    model_checkpoint = tf.keras.callbacks.ModelCheckpoint(
        filepath=str(MODEL_PATH),
        monitor="val_loss",
        save_best_only=True,
        mode="min",
        verbose=1
    )

    reduce_learning_rate = tf.keras.callbacks.ReduceLROnPlateau(
        monitor="val_loss",
        factor=0.5,
        patience=3,
        min_lr=0.000001,
        verbose=1
    )

    return [
        early_stopping,
        model_checkpoint,
        reduce_learning_rate
    ]


# ==========================================
# 4. TRAIN IMPROVED CNN MODEL
# ==========================================

def train_improved_model():

    print("\n" + "=" * 60)
    print("TOMATO PLANT DISEASE DETECTION")
    print("IMPROVED CNN TRAINING EXPERIMENT")
    print("=" * 60)

    # Load datasets.
    train_ds, validation_ds, test_ds, class_names = load_datasets()

    print("\nDataset loaded successfully.")
    print("Number of classes:", len(class_names))
    print("Classes:", class_names)

    # Load class weights.
    class_weights = load_class_weights(class_names)

    # Build a new CNN from scratch.
    print("\nBuilding a new custom CNN model...")

    model = build_cnn_model()

    # Compile model.
    model.compile(
        optimizer=tf.keras.optimizers.Adam(
            learning_rate=LEARNING_RATE
        ),
        loss=tf.keras.losses.SparseCategoricalCrossentropy(),
        metrics=["accuracy"]
    )

    print("\nModel compilation completed.")
    model.summary()

    # Create callbacks.
    callbacks = create_callbacks()

    # Train using training and validation data only.
    print("\nStarting improved model training...")

    history = model.fit(
        train_ds,
        validation_data=validation_ds,
        epochs=EPOCHS,
        class_weight=class_weights,
        callbacks=callbacks
    )

    print("\n" + "=" * 60)
    print("IMPROVED MODEL TRAINING COMPLETED")
    print("=" * 60)

    print("\nImproved model location:")
    print(MODEL_PATH)

    print("\nCompleted epochs:", len(history.history["loss"]))

    print(
        "Best validation accuracy:",
        max(history.history["val_accuracy"])
    )

    print(
        "Best validation loss:",
        min(history.history["val_loss"])
    )

    print("\nThe test dataset was not used for training or model selection.")


# ==========================================
# 5. PROGRAM ENTRY POINT
# ==========================================

if __name__ == "__main__":

    train_improved_model()
