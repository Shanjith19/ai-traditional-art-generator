# from fastapi import APIRouter, HTTPException, Request
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from diffusers import StableDiffusionPipeline
import torch
import o
router = APIRouter()

# 🔄 Load model
print("🔄 Loading Stable Diffusion 2.1 Base model (optimized)...")

try:
    device = "cuda" if torch.cuda.is_available() else "cpu"

    pipe = StableDiffusionPipeline.from_pretrained(
        "stabilityai/stable-diffusion-2-1-base",
        torch_dtype=torch.float16 if device == "cuda" else torch.float32
    ).to(device)

    print(f"✅ Model loaded successfully on {device.upper()} mode")

except Exception as e:
    print("❌ Model loading failed:", str(e))
    raise RuntimeError(f"Model loading failed: {e}")

# 📦 Request model
class PromptRequest(BaseModel):
    prompt: str
    style: str

# 🎨 Image generation route
@router.post("/")
async def generate_image(request: Request, prompt_request: PromptRequest):
    try:
        # Combine user prompt + art style
        full_prompt = f"{prompt_request.prompt}, in {prompt_request.style} traditional Indian art style"
        print(f"🎨 Generating image for: {full_prompt}")

        # Generate with fewer steps for speed
        with torch.no_grad():
            image = pipe(
                full_prompt,
                height=384,
                width=384,
                num_inference_steps=25
            ).images[0]

        # Save image
        os.makedirs("generated", exist_ok=True)
        image_path = f"generated/generated_{abs(hash(full_prompt))}.png"
        image.save(image_path)

        return {"image_url": f"http://127.0.0.1:8000/{image_path}"}

    except Exception as e:
        print("❌ Error:", str(e))
        raise HTTPException(status_code=500, detail=str(e))
