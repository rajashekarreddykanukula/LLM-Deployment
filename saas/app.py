from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def instant():
    return " 2nd time Repush Welcome to SAAS App! Automatic deployment successful!"