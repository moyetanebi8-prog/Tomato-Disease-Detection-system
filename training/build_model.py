
import tensorflow as tf


# ==========================================
# 1. MODEL CONFIGURATION
# ==========================================

IMAGE_HEIGHT = 128
IMAGE_WIDTH = 128
CHANNELS = 3
NUM_CLASSES = 10

DROPOUT_RATE = 0.5


# ==========================================
# 2. CREATE CUSTOM CNN MODEL
# ==========================================

def build_cnn_model():

    # Input layer
    inputs = tf.keras.Input(
        shape=(IMAGE_HEIGHT, IMAGE_WIDTH, CHANNELS),
        name="input_image"
    )

    # Data augmentation
    augmentation = tf.keras.Sequential(
        [
            tf.keras.layers.RandomFlip("horizontal"),
            tf.keras.layers.RandomRotation(0.08),
            tf.keras.layers.RandomZoom(0.1),
            tf.keras.layers.RandomTranslation(
                height_factor=0.1,
                width_factor=0.1
            )
        ],
        name="data_augmentation"
    )

    x = augmentation(inputs)

    # ======================================
    # CNN BLOCK 1 - 32 FILTERS
    # ======================================

    x = tf.keras.layers.Conv2D(
        32,
        kernel_size=(3, 3),
        padding="same",
        activation="relu",
        name="conv_block_1"
    )(x)

    x = tf.keras.layers.MaxPooling2D(
        pool_size=(2, 2),
        name="pool_block_1"
    )(x)

    # ======================================
    # CNN BLOCK 2 - 64 FILTERS
    # ======================================

    x = tf.keras.layers.Conv2D(
        64,
        kernel_size=(3, 3),
        padding="same",
        activation="relu",
        name="conv_block_2"
    )(x)

    x = tf.keras.layers.MaxPooling2D(
        pool_size=(2, 2),
        name="pool_block_2"
    )(x)

    # ======================================
    # CNN BLOCK 3 - 128 FILTERS
    # ======================================

    x = tf.keras.layers.Conv2D(
        128,
        kernel_size=(3, 3),
        padding="same",
        activation="relu",
        name="conv_block_3"
    )(x)

    x = tf.keras.layers.MaxPooling2D(
        pool_size=(2, 2),
        name="pool_block_3"
    )(x)

    # ======================================
    # CNN BLOCK 4 - 256 FILTERS
    # ======================================

    x = tf.keras.layers.Conv2D(
        256,
        kernel_size=(3, 3),
        padding="same",
        activation="relu",
        name="conv_block_4"
    )(x)

    x = tf.keras.layers.MaxPooling2D(
        pool_size=(2, 2),
        name="pool_block_4"
    )(x)

    # ======================================
    # CLASSIFICATION HEAD
    # ======================================

    x = tf.keras.layers.GlobalAveragePooling2D(
        name="global_average_pooling"
    )(x)

    x = tf.keras.layers.Dropout(
        DROPOUT_RATE,
        name="dropout"
    )(x)

    x = tf.keras.layers.Dense(
        128,
        activation="relu",
        name="dense_features"
    )(x)

    outputs = tf.keras.layers.Dense(
        NUM_CLASSES,
        activation="softmax",
        name="disease_predictions"
    )(x)

    # ======================================
    # CREATE MODEL
    # ======================================

    model = tf.keras.Model(
        inputs=inputs,
        outputs=outputs,
        name="Tomato_Disease_Custom_CNN"
    )

    return model


# ==========================================
# 3. BUILD AND DISPLAY MODEL
# ==========================================

if __name__ == "__main__":

    model = build_cnn_model()

    print("\nCUSTOM TOMATO DISEASE CNN")
    print("=" * 50)

    model.summary()

    print("\nModel successfully created!")

    print("Input shape:", model.input_shape)
    print("Output shape:", model.output_shape)
    print("Total parameters:", model.count_params())
