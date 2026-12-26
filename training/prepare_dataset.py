
from pathlib import Path
from collections import defaultdict
import hashlib
import shutil

# Project directories
PROJECT_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = PROJECT_ROOT / "dataset" / "raw" / "plantvillage"
PROCESSED_DIR = PROJECT_ROOT / "dataset" / "processed"

# Original class names and their readable names
CLASS_MAPPING = {
    "Tomato___Bacterial_spot": "Bacterial Spot",
    "Tomato___Early_blight": "Early Blight",
    "Tomato___Late_blight": "Late Blight",
    "Tomato___Leaf_Mold": "Leaf Mold",
    "Tomato___Septoria_leaf_spot": "Septoria Leaf Spot",
    "Tomato___Spider_mites Two-spotted_spider_mite": "Spider Mites",
    "Tomato___Target_Spot": "Target Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": "Tomato Yellow Leaf Curl Virus",
    "Tomato___Tomato_mosaic_virus": "Tomato Mosaic Virus",
    "Tomato___healthy": "Healthy",
}

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def calculate_hash(file_path):
    """Calculate the SHA-256 hash of an image."""
    sha256 = hashlib.sha256()

    with file_path.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            sha256.update(chunk)

    return sha256.hexdigest()


def main():
    print("Starting dataset preparation...\n")

    if not RAW_DIR.exists():
        raise FileNotFoundError(f"Raw dataset not found: {RAW_DIR}")

    # Prevent accidental overwriting of existing processed data.
    if PROCESSED_DIR.exists() and any(PROCESSED_DIR.rglob("*")):
        raise FileExistsError(
            "The processed folder is not empty. "
            "Please inspect it before running this script again."
        )

    seen_hashes = {}
    class_counts = defaultdict(int)

    total_images = 0
    duplicate_images = 0

    for original_class, clean_class in CLASS_MAPPING.items():

        source_folder = RAW_DIR / original_class

        if not source_folder.exists():
            raise FileNotFoundError(
                f"Missing class folder: {source_folder}"
            )

        destination_folder = PROCESSED_DIR / clean_class
        destination_folder.mkdir(parents=True, exist_ok=True)

        for image_path in sorted(source_folder.iterdir()):

            if not image_path.is_file():
                continue

            if image_path.suffix.lower() not in IMAGE_EXTENSIONS:
                continue

            total_images += 1
            image_hash = calculate_hash(image_path)

            if image_hash in seen_hashes:
                previous_class = seen_hashes[image_hash]

                if previous_class != original_class:
                    raise ValueError(
                        "An identical image was found in different classes: "
                        f"{previous_class} and {original_class}"
                    )

                duplicate_images += 1
                continue

            seen_hashes[image_hash] = original_class

            destination = destination_folder / image_path.name
            shutil.copy2(image_path, destination)

            class_counts[clean_class] += 1

    print("\nDataset preparation completed!")
    print("\nClass distribution:")

    for class_name in sorted(CLASS_MAPPING.values()):
        print(f"{class_name}: {class_counts[class_name]} images")

    print("\nSummary:")
    print(f"Original images: {total_images}")
    print(f"Duplicate images skipped: {duplicate_images}")
    print(f"Unique processed images: {sum(class_counts.values())}")
    print(f"Output folder: {PROCESSED_DIR}")


if __name__ == "__main__":
    main()
