from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import base64
import io
import os

import torch
from torchvision import transforms

app = Flask(__name__)
CORS(app)

# --------------------------------------------------
# SETTINGS
# --------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model", "age_cnn_model.pt")
IMG_WIDTH = 128
IMG_HEIGHT = 128

# True: model tek bir yaş değeri döndürüyor
# False: model sınıf indexi/logit döndürüyor
IS_REGRESSION_MODEL = True

# Eğer classification model ise doldur
# Örnek:
# CLASS_LABELS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60]
CLASS_LABELS = []

device = torch.device("cpu")

# --------------------------------------------------
# LOAD TORCHSCRIPT MODEL
# --------------------------------------------------
model = torch.jit.load(MODEL_PATH, map_location=device)
model.eval()

# --------------------------------------------------
# IMAGE PREPROCESSING
# --------------------------------------------------
transform = transforms.Compose([
    transforms.Resize((IMG_HEIGHT, IMG_WIDTH)),
    transforms.ToTensor(),
])

def decode_base64_image(image_data: str):
    if "," in image_data:
        image_data = image_data.split(",")[1]

    image_bytes = base64.b64decode(image_data)
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    return image

def preprocess_image(image: Image.Image):
    tensor = transform(image)          # (C, H, W)
    tensor = tensor.unsqueeze(0)       # (1, C, H, W)
    return tensor.to(device)

def predict_age_from_model(input_tensor):
    with torch.no_grad():
        output = model(input_tensor)

        if IS_REGRESSION_MODEL:
            # Beklenen örnekler:
            # [[24.7]] veya [24.7] veya tek scalar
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

            return int(round(predicted_age))

        # Classification senaryosu
        if not CLASS_LABELS:
            raise ValueError("CLASS_LABELS is empty for classification model.")

        if isinstance(output, torch.Tensor):
            pred_index = int(torch.argmax(output, dim=1).item())
        else:
            raise ValueError("Unexpected non-tensor output for classification model.")

        return int(CLASS_LABELS[pred_index])

# --------------------------------------------------
# ROUTES
# --------------------------------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "TorchScript Age Prediction API is running"})

@app.route("/predict-age", methods=["POST"])
def predict_age():
    try:
        data = request.get_json()

        if not data or "image" not in data:
            return jsonify({"error": "No image provided"}), 400

        image_data = data["image"]
        image = decode_base64_image(image_data)
        input_tensor = preprocess_image(image)
        predicted_age = predict_age_from_model(input_tensor)

        return jsonify({
            "age": predicted_age
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

# --------------------------------------------------
# RUN
# --------------------------------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)