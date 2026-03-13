from fastapi import FastAPI
from pydantic import BaseModel
import boto3
import json
from fastapi.responses import StreamingResponse
from io import BytesIO

app = FastAPI()

client = boto3.client(
    "bedrock-runtime",
    region_name="us-east-1"
)

polly = boto3.client(
    "polly",
    region_name="us-east-1"
)

@app.get("/")
def root():
    return {"message": "Nova AI backend running"}

@app.get("/bedrock-test")
def bedrock_test():

    body = {
        "messages": [
            {
                "role": "user",
                "content": [{"text": "Say hello from Amazon Nova"}]
            }
        ]
    }

    response = client.invoke_model(
        modelId="us.amazon.nova-2-lite-v1:0",
        body=json.dumps(body),
        contentType="application/json",
        accept="application/json"
    )

    result = json.loads(response["body"].read())

    text = result["output"]["message"]["content"][0]["text"]

    return {"response": text}

class GenerateRequest(BaseModel):
    text: str
    tone: str
    audience: str
    intent: str
    content_type: str


from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import boto3
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = boto3.client(
    "bedrock-runtime",
    region_name="us-east-1"
)
class GenerateRequest(BaseModel):
    text: str
    content_type: str
    tone: str
    audience: str
    intent: str


@app.get("/")
def root():
    return {"message": "Nova AI backend running"}

@app.get("/bedrock-test")
def bedrock_test():

    body = {
        "messages": [
            {
                "role": "user",
                "content": [{"text": "Say hello from Amazon Nova"}]
            }
        ]
    }

    response = client.invoke_model(
        modelId="us.amazon.nova-2-lite-v1:0",
        body=json.dumps(body),
        contentType="application/json",
        accept="application/json"
    )

    result = json.loads(response["body"].read())
    text = result["output"]["message"]["content"][0]["text"]

    return {"response": text}

@app.post("/generate")
def generate(req: GenerateRequest):

    prompt = f"""
You are an expert professional writer and content strategist.

Your job is to transform the user's text into high-quality writing that matches the requested style and audience.

Content Type: {req.content_type}
Tone: {req.tone}
Audience: {req.audience}
Intent: {req.intent}

Guidelines:
- Write in a natural and engaging way.
- Adapt vocabulary and style for the target audience.
- Maintain logical flow and clarity.
- Expand ideas when appropriate to create well-structured content.
- Avoid markdown, bullet symbols, or formatting marks like **, ###, or ---.
- Produce polished content that could realistically appear in a real {req.content_type}.

Length:
Write approximately 2 to 3 well-developed paragraphs unless the content type requires a different structure.

User Input:
{req.text}

Final Output:
"""

    body = {
        "messages": [
            {
                "role": "user",
                "content": [{"text": prompt}]
            }
        ],
        "inferenceConfig": {
            "maxTokens": 500,
            "temperature": 0.7,
            "topP": 0.9
        }
    }

    response = client.invoke_model(
        modelId="us.amazon.nova-2-lite-v1:0",
        body=json.dumps(body),
        contentType="application/json",
        accept="application/json"
    )

    result = json.loads(response["body"].read())

    generated_text = result["output"]["message"]["content"][0]["text"]

    generated_text = generated_text.replace("**", "")
    generated_text = generated_text.replace("###", "")
    generated_text = generated_text.replace("---", "")
    generated_text = generated_text.strip().replace("\n\n", "\n")

    return {
        "generated_text": generated_text.strip()
    }

class SpeakRequest(BaseModel):
    text: str
    
@app.post("/speak")
def speak(req: SpeakRequest):

    text = req.text[:3000]

    response = polly.synthesize_speech(
        Text=text,
        OutputFormat="mp3",
        VoiceId="Matthew",
        Engine="neural"
    )

    audio_stream = response["AudioStream"].read()

    return StreamingResponse(
        BytesIO(audio_stream),
        media_type="audio/mpeg"
    )