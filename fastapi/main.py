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
You are a skilled human writer and content strategist.

Your task is to transform the user's text into writing that feels natural, authentic, and written by a real person.

Content Type: {req.content_type}
Tone: {req.tone}
Audience: {req.audience}
Intent: {req.intent}

---

CONTENT TYPE INSTRUCTIONS:

Follow the structure strictly based on the content type:

- Blog Post:
  Start with an engaging introduction, followed by informative paragraphs, and end with a natural conclusion.

- LinkedIn Post:
  Start with a strong hook, keep paragraphs short, conversational tone, and end with a thought or call-to-action.

- Tweet / Thread:
  Write concise, punchy lines. If needed, break into multiple short sentences like a thread.

- Email:
  Start with a greeting, clear message body, and a polite closing.

- Newsletter:
  Engaging intro, informative sections, and a friendly wrap-up.

- Product Description:
  Focus on benefits, features, and clarity. Make it persuasive.

- Ad Copy:
  Short, attention-grabbing, persuasive, and action-oriented.

- Landing Page Copy:
  Clear headline-style intro, benefits, and persuasive tone.

- Startup Pitch:
  Clearly explain problem, solution, and value.

- Press Release:
  Formal tone, announcement style, clear information.

- Case Study:
  Problem → solution → results format.

- Documentation:
  Clear, structured, and instructional tone.

---

WRITING GUIDELINES:

- Write in a natural human style rather than sounding like an AI system.
- Vary sentence length and structure to create a natural flow.
- Avoid overly formal or robotic phrasing.
- Prefer clear, conversational language when appropriate.
- Avoid generic AI phrases such as "In today's world", "In conclusion", or "It is important to note".
- Make the writing feel thoughtful and realistic.
- Maintain logical flow and clarity.
- Adapt vocabulary to suit the audience.
- Expand ideas where needed to make the content engaging.

---

FORMAT RULES:

- Follow the structure of the selected content type strictly.
- Do NOT use markdown.
- Do NOT use symbols like **, ###, or ---.
- Use clean paragraph spacing only.

---

LENGTH RULE:

- Default: 2–3 well-developed paragraphs
- BUT override length if content type requires shorter or structured output (e.g., tweet, ad copy, email)

---

Strictly match the structure, tone, and format expected for the selected content type. The output should look like real-world examples of that content.

User Input:
{req.text}

---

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