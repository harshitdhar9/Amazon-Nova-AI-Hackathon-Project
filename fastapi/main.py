from fastapi import FastAPI
import boto3
import json

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Nova translator backend running"}

@app.get("/bedrock-test")
def bedrock_test():

    client = boto3.client(
        "bedrock-runtime",
        region_name="us-east-1"
    )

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

    return result