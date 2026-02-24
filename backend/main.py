from fastapi import FastAPI
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import engine, SessionLocal, Base
from models import User

Base.metadata.create_all(bind=engine)

app = FastAPI()

class UserCreate(BaseModel):
    name: str
    address: str
    age: int

@app.post("/submit")
def create_user(user: UserCreate):
    db: Session = SessionLocal()
    new_user = User(
        name=user.name,
        address=user.address,
        age=user.age
    )
    db.add(new_user)
    db.commit()
    db.close()
    return {"message": "Information submitted successfully"}