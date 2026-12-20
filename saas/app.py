from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def instant():
    return " Repush Welcome to SAAS App! Automatic deployment successful!"