# TomatoCare – Tomato Plant Disease Detection and Recognition System

TomatoCare is an AI-powered web application designed to identify tomato plant diseases from leaf images using a custom-trained Convolutional Neural Network (CNN).

The system provides an interactive React frontend and a Flask REST API backend to support image-based disease detection.

## Features

- Upload tomato leaf images for disease detection.
- Capture or select images through the detection interface.
- AI-powered disease classification using a custom CNN.
- Prediction confidence display.
- Prediction history management.
- Disease information for 10 tomato disease classes.
- Reports and prediction statistics.
- Light and Dark themes.
- User-configurable application preferences.

## Supported Disease Classes

1. Bacterial Spot
2. Early Blight
3. Healthy
4. Late Blight
5. Leaf Mold
6. Septoria Leaf Spot
7. Spider Mites
8. Target Spot
9. Tomato Mosaic Virus
10. Tomato Yellow Leaf Curl Virus

## Technology Stack

### Frontend
- React 19
- Vite
- JavaScript
- CSS
- React Router
- Lucide React

### Backend
- Python
- Flask
- Flask-CORS
- OpenCV
- Pillow

### Machine Learning
- TensorFlow / Keras
- NumPy
- Scikit-learn
- Custom Convolutional Neural Network (CNN)

## Model Information

The project uses a CNN trained from scratch rather than a pretrained classification model.

| Property | Value |
|---|---|
| Architecture | Custom CNN |
| Input image size | 128 × 128 |
| Input channels | 3 (RGB) |
| Output classes | 10 |
| Test accuracy | 92.66% |
| Macro F1-score | 91.33% |
| Weighted F1-score | 92.72% |

These results were obtained from the project's held-out test split.

## Project Structure

```text
Tomato-Disease-Detection/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── routes/
│   ├── model/
│   └── image_processing/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── dataset/
│   ├── raw/
│   ├── processed/
│   └── split/
│
├── training/
│   ├── analyze_dataset.py
│   ├── build_model.py
│   ├── load_dataset.py
│   ├── prepare_dataset.py
│   ├── split_dataset.py
│   ├── train_model.py
│   └── train_improved_model.py
│
├── saved_models/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Tomato-Disease-Detection.git
cd Tomato-Disease-Detection
```

### 2. Backend Setup

Create and activate a Python virtual environment.

Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r backend/requirements.txt
```

### 3. Frontend Setup

Open a terminal inside the frontend directory:

```bash
cd frontend
npm install
```

### 4. Model Setup

The trained model files are excluded from this GitHub repository because of their size.

Obtain the trained model separately and place the required model file in the `saved_models/` directory.

The backend model loader must reference the correct model path.

### 5. Run the Backend

From the project root:

```powershell
python -m backend.app
```

The Flask API will run at:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

### 6. Run the Frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Open the local Vite address displayed in the terminal, usually:

```text
http://localhost:5173
```

## Dataset and Training

The model was trained using tomato leaf images from the PlantVillage dataset.

The training workflow includes:

1. Dataset analysis.
2. Image preprocessing.
3. Duplicate image handling.
4. Dataset splitting.
5. Class-weight calculation.
6. CNN model construction.
7. Model training and evaluation.

The dataset and trained model files are not included in this repository.

## Development Checks

Run the frontend lint check:

```bash
cd frontend
npm run lint
```

Build the frontend:

```bash
npm run build
```

## Important Notes

- This system is an academic and research project.
- Predictions are based on the trained model and image quality.
- Model confidence is not a guarantee of diagnostic correctness.
- The project does not replace professional agricultural diagnosis.
- The dataset and trained model must be obtained separately.

## License

A license has not yet been selected for this project.

## Author

Developed as a Tomato Plant Disease Detection and Recognition System project.