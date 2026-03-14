import base64
import io
import os

import torch
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image
from torchvision import transforms

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model", "age_cnn_model.pt")
IMG_WIDTH = 128
IMG_HEIGHT = 128
MIN_AGE = 0
MAX_AGE = 100

# Set this to False and provide CLASS_LABELS if the exported model is a classifier.
IS_REGRESSION_MODEL = True
CLASS_LABELS = []

device = torch.device("cpu")
model = None
model_load_error = None


def load_model():
    global model, model_load_error

    try:
        loaded_model = torch.jit.load(MODEL_PATH, map_location=device)
        loaded_model.eval()
        model = loaded_model
        model_load_error = None
    except Exception as exc:
        model = None
        model_load_error = str(exc)


load_model()

transform = transforms.Compose([
    transforms.Resize((IMG_HEIGHT, IMG_WIDTH)),
    transforms.ToTensor(),
])


def decode_base64_image(image_data: str):
    if "," in image_data:
        image_data = image_data.split(",", maxsplit=1)[1]

    image_bytes = base64.b64decode(image_data, validate=True)
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    return image


def preprocess_image(image: Image.Image):
    tensor = transform(image)
    tensor = tensor.unsqueeze(0)
    return tensor.to(device)


def predict_age_from_model(input_tensor):
    if model is None:
        raise RuntimeError("Model is not loaded.")

    with torch.no_grad():
        output = model(input_tensor)

        if IS_REGRESSION_MODEL:
            if isinstance(output, torch.Tensor):
                output = output.cpu()

                if output.ndim == 2:
                    predicted_age = float(output[0][0].item())
                elif output.ndim == 1:
                    predicted_age = float(output[0].item())
                else:
                    predicted_age = float(output.item())
            else:
                predicted_age = float(output)

            rounded_age = int(round(predicted_age))
            return max(MIN_AGE, min(MAX_AGE, rounded_age))

        if not CLASS_LABELS:
            raise ValueError("CLASS_LABELS is empty for classification model.")

        if isinstance(output, torch.Tensor):
            pred_index = int(torch.argmax(output, dim=1).item())
        else:
            raise ValueError("Unexpected non-tensor output for classification model.")

        return int(CLASS_LABELS[pred_index])


def model_status_payload():
    return {
        "modelLoaded": model is not None,
        "source": "torchscript",
        "inferenceMode": "regression" if IS_REGRESSION_MODEL else "classification",
        "ageRange": {"min": MIN_AGE, "max": MAX_AGE},
        "error": model_load_error,
    }


@app.route("/", methods=["GET"])
def home():
    status_code = 200 if model is not None else 503
    return jsonify({
        "message": "TorchScript Age Prediction API is running",
        **model_status_payload(),
    }), status_code


@app.route("/health", methods=["GET"])
def health():
    status_code = 200 if model is not None else 503
    return jsonify({
        "status": "ok" if model is not None else "error",
        **model_status_payload(),
    }), status_code


@app.route("/predict-age", methods=["POST"])
def predict_age():
    try:
        if model is None:
            return jsonify({
                "error": model_load_error or "Model failed to load.",
                **model_status_payload(),
            }), 503

        data = request.get_json(silent=True)

        if not data or "image" not in data:
            return jsonify({"error": "No image provided"}), 400

        image_data = data["image"]
        image = decode_base64_image(image_data)
        input_tensor = preprocess_image(image)
        predicted_age = predict_age_from_model(input_tensor)

        return jsonify({
            "age": predicted_age,
            **model_status_payload(),
        })
    except Exception as exc:
        return jsonify({
            "error": str(exc),
            **model_status_payload(),
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
