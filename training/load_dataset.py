
from pathlib import Path
import tensorflow as tf


# ==========================================
# 1. CONFIGURATION
# ==========================================

PROJECT_DIR = Path(__file__).resolve().parent.parent
DATASET_DIR = PROJECT_DIR / "dataset" / "split"

TRAIN_DIR = DATASET_DIR / "train"
VALIDATION_DIR = DATASET_DIR / "validation"
TEST_DIR = DATASET_DIR / "test"

IMAGE_SIZE = (128, 128)
BATCH_SIZE = 32
RANDOM_SEED = 42

AUTOTUNE = tf.data.AUTOTUNE

# ==========================================
# DATA AUGMENTATION
# ==========================================

def create_data_augmentation():

    augmentation = tf.keras.Sequential(
        [
            tf.keras.layers.RandomFlip(
                "horizontal"
            ),

            tf.keras.layers.RandomRotation(
                0.08
            ),

            tf.keras.layers.RandomZoom(
                0.1
            ),

            tf.keras.layers.RandomTranslation(
                height_factor=0.1,
                width_factor=0.1
            )
        ],
        name="data_augmentation"
    )

    return augmentation


# ==========================================
# 2. LOAD TRAINING DATASET
# ==========================================

def load_datasets():

    print("Loading tomato disease datasets...")

    train_ds = tf.keras.utils.image_dataset_from_directory(
        TRAIN_DIR,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        color_mode="rgb",
        label_mode="int",
        shuffle=True,
        seed=RANDOM_SEED
    )

    # Get the class names assigned by TensorFlow.
    class_names = train_ds.class_names

    print("\nDetected classes:")
    for index, class_name in enumerate(class_names):
        print(f"{index}: {class_name}")


    # ==========================================
    # 3. LOAD VALIDATION DATASET
    # ==========================================

    validation_ds = tf.keras.utils.image_dataset_from_directory(
        VALIDATION_DIR,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        color_mode="rgb",
        label_mode="int",
        class_names=class_names,
        shuffle=False
    )


    # ==========================================
    # 4. LOAD TEST DATASET
    # ==========================================

    test_ds = tf.keras.utils.image_dataset_from_directory(
        TEST_DIR,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        color_mode="rgb",
        label_mode="int",
        class_names=class_names,
        shuffle=False
    )


    # ==========================================
    # 5. NORMALIZE IMAGE PIXEL VALUES
    # ==========================================

    def normalize_images(images, labels):
        images = tf.cast(images, tf.float32) / 255.0
        return images, labels

    train_ds = train_ds.map(
        normalize_images,
        num_parallel_calls=AUTOTUNE
    )

    validation_ds = validation_ds.map(
        normalize_images,
        num_parallel_calls=AUTOTUNE
    )

    test_ds = test_ds.map(
        normalize_images,
        num_parallel_calls=AUTOTUNE
    )


    # ==========================================
    # 6. PREFETCH DATA FOR BETTER PERFORMANCE
    # ==========================================

    train_ds = train_ds.prefetch(AUTOTUNE)
    validation_ds = validation_ds.prefetch(AUTOTUNE)
    test_ds = test_ds.prefetch(AUTOTUNE)


    return train_ds, validation_ds, test_ds, class_names


# ==========================================
# 7. TEST DATASET LOADING
# ==========================================

if __name__ == "__main__":

    train_ds, validation_ds, test_ds, class_names = load_datasets()

    print("\nDataset loading completed successfully!")

    # Inspect one training batch.
    images, labels = next(iter(train_ds))

        # Test data augmentation.
    augmentation = create_data_augmentation()

    augmented_images = augmentation(
        images,
        training=True
    )

    print("\nData augmentation test:")
    print("Original image shape:", images.shape)
    print("Augmented image shape:", augmented_images.shape)
    print(
        "Augmented minimum pixel value:",
        float(tf.reduce_min(augmented_images))
    )
    print(
        "Augmented maximum pixel value:",
        float(tf.reduce_max(augmented_images))
    )

    print("\nTraining batch information:")
    print("Image shape:", images.shape)
    print("Label shape:", labels.shape)
    print("Minimum pixel value:", float(tf.reduce_min(images)))
    print("Maximum pixel value:", float(tf.reduce_max(images)))

    print("\nNumber of classes:", len(class_names))
    print("Training batches:", train_ds.cardinality().numpy())
    print("Validation batches:", validation_ds.cardinality().numpy())
    print("Test batches:", test_ds.cardinality().numpy())
