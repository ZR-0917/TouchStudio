from math import pi
from typing import Annotated, Literal
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ConfigDict
from backend.robot_adapters.mock import MockRobotAdapter

Angle = Annotated[float, Field(ge=-pi, le=pi, allow_inf_nan=False)]
class JointCommand(BaseModel):
    model_config = ConfigDict(extra="forbid")
    joints: list[Angle] = Field(min_length=6, max_length=6)
class RobotState(JointCommand):
    mode: Literal["simulation"] = "simulation"
    modelId: Literal["demo-six-axis"] = "demo-six-axis"

app = FastAPI(title="TouchStudio simulation API", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"], allow_methods=["GET", "PUT", "POST"], allow_headers=["Content-Type"])
robot = MockRobotAdapter()
@app.get("/api/robot", response_model=RobotState)
def state():
    return RobotState(joints=robot.read())
@app.put("/api/robot/joints", response_model=RobotState)
def joints(command: JointCommand):
    return RobotState(joints=robot.set_joints(command.joints))
@app.post("/api/robot/reset", response_model=RobotState)
def reset():
    return RobotState(joints=robot.reset())
