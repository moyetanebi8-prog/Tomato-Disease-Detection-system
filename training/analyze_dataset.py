
from pathlib import Path
from collections import Counter
import json

# Project directories
PROJECT_ROOT = Path(__file__).resolve().parent.parent
SPLIT_DIR = PROJECT_ROOT / "dataset" / "split"

# Supported image formats
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def count_images(folder):
    return sum(
        1 for path in folder.iterdir()
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
    )


def main():
    print("Starting dataset imbalance analysis...\n")

    train_dir = SPLIT_DIR / "train"
    validation_dir = SPLIT_DIR / "validation"
    test_dir = SPLIT_DIR / "test"

    # Check that all dataset folders exist
    for folder in [train_dir, validation_dir, test_dir]:
        if not folder.exists():
            raise FileNotFoundError(
                f"Dataset folder not found: {folder}"
            )

    # Get class names from training folders
    classes = sorted(
        folder.name for folder in train_dir.iterdir()
        if folder.is_dir()
    )

    if not classes:
        raise ValueError("No training classes found.")

    # Verify that all splits contain the same classes
    for split_name, split_dir in [
        ("validation", validation_dir),
        ("test", test_dir)
    ]:
        split_classes = sorted(
            folder.name for folder in split_dir.iterdir()
            if folder.is_dir()
        )

        if split_classes != classes:
            raise ValueError(
                f"Class folders in {split_name} do not match training."
            )

    # Count training images for each class
    train_counts = {
        class_name: count_images(train_dir / class_name)
        for class_name in classes
    }

    total_images = sum(train_counts.values())
    number_of_classes = len(classes)

    if any(count == 0 for count in train_counts.values()):
        raise ValueError("At least one class has no training images.")

    print("TRAINING CLASS DISTRIBUTION")
    print("-" * 45)

    for class_name, count in train_counts.items():
        percentage = (count / total_images) * 100

        print(
            f"{class_name}: {count} images "
            f"({percentage:.2f}%)"
        )

    # Calculate balanced class weights
    # Formula: total images / (number of classes * class images)
    class_weights = {
        class_name: round(
            total_images / (number_of_classes * count), 6
        )
        for class_name, count in train_counts.items()
    }

    print("\nCALCULATED CLASS WEIGHTS")
    print("-" * 45)

    for class_name, weight in class_weights.items():
        print(f"{class_name}: {weight}")

    # Save weights for later CNN training
    output_file = PROJECT_ROOT / "training" / "class_weights.json"

    with open(output_file, "w", encoding="utf-8") as file:
        json.dump(class_weights, file, indent=4)

    print("\nAnalysis completed successfully!")
    print("Total training images:", total_images)
    print("Number of classes:", number_of_classes)
    print("Saved class weights to:", output_file)


if __name__ == "__main__":
    main()
