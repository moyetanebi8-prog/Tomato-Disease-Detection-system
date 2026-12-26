
from pathlib import Path
from collections import Counter
from sklearn.model_selection import train_test_split
import shutil

# Project directories
PROJECT_ROOT = Path(__file__).resolve().parent.parent

SOURCE_DIR = PROJECT_ROOT / "dataset" / "processed"
SPLIT_DIR = PROJECT_ROOT / "dataset" / "split"

# Split proportions
TRAIN_RATIO = 0.70
VALIDATION_RATIO = 0.15
TEST_RATIO = 0.15

# Reproducible random seed
RANDOM_SEED = 42

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def main():
    print("Starting dataset splitting...\n")

    if not SOURCE_DIR.exists():
        raise FileNotFoundError("Processed dataset folder not found.")

    # Prevent accidental overwriting of existing split data
    if SPLIT_DIR.exists() and any(
        path.is_file() for path in SPLIT_DIR.rglob("*")
    ):
        raise FileExistsError(
            "The split folder contains files. "
            "Inspect it before running this script."
        )

    images = []
    labels = []

    # Collect all image paths and their class labels
    for class_folder in sorted(SOURCE_DIR.iterdir()):

        if not class_folder.is_dir():
            continue

        class_name = class_folder.name

        for image_path in sorted(class_folder.iterdir()):

            if image_path.is_file() and image_path.suffix.lower() in IMAGE_EXTENSIONS:
                images.append(image_path)
                labels.append(class_name)

    if not images:
        raise ValueError("No images were found in the processed dataset.")

    print("Total images:", len(images))
    print("Number of classes:", len(set(labels)))

    # First split: 70% training and 30% temporary data
    X_train, X_temp, y_train, y_temp = train_test_split(
        images,
        labels,
        test_size=1 - TRAIN_RATIO,
        stratify=labels,
        random_state=RANDOM_SEED
    )

    # Second split: divide temporary data equally
    X_validation, X_test, y_validation, y_test = train_test_split(
        X_temp,
        y_temp,
        test_size=0.5,
        stratify=y_temp,
        random_state=RANDOM_SEED
    )

    datasets = {
        "train": (X_train, y_train),
        "validation": (X_validation, y_validation),
        "test": (X_test, y_test)
    }

    # Copy images into their respective folders
    for split_name, (split_images, split_labels) in datasets.items():

        for image_path, class_name in zip(split_images, split_labels):

            destination_folder = SPLIT_DIR / split_name / class_name
            destination_folder.mkdir(parents=True, exist_ok=True)

            shutil.copy2(
                image_path,
                destination_folder / image_path.name
            )

    # Display final split summary
    print("\nDataset splitting completed!")
    print("\nSplit summary:")

    for split_name, (split_images, split_labels) in datasets.items():

        print(f"\n{split_name.upper()}: {len(split_images)} images")

        counts = Counter(split_labels)

        for class_name in sorted(counts):
            print(f"  {class_name}: {counts[class_name]}")

    print("\nTotal images distributed:",
          len(X_train) + len(X_validation) + len(X_test))

    print("Random seed:", RANDOM_SEED)
    print("Output directory:", SPLIT_DIR)


if __name__ == "__main__":
    main()
