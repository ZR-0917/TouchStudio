import pytest
from fastapi.testclient import TestClient
from backend.api.main import app, robot
from backend.robot_adapters.mock import MockRobotAdapter
client = TestClient(app)
@pytest.fixture(autouse=True)
def clean():
    robot.reset()
def test_simulation_and_roundtrip():
    assert isinstance(robot, MockRobotAdapter)
    assert client.get('/api/robot').json()['mode'] == 'simulation'
    values = [.1, -.2, .3, -.4, .5, -.6]
    assert client.put('/api/robot/joints', json={'joints': values}).json()['joints'] == values
    assert client.get('/api/robot').json()['joints'] == values
    assert client.post('/api/robot/reset').json()['joints'] == [0]*6
@pytest.mark.parametrize('values', [[0]*5, [0]*7, [4]*6, ['bad']*6])
def test_rejects_bad_input_atomically(values):
    assert client.put('/api/robot/joints',json={'joints':values}).status_code == 422
    assert robot.read() == [0]*6
def test_defensive_copy_and_nonfinite():
    state=robot.read(); state[0]=1
    assert robot.read()[0] == 0
    with pytest.raises(ValueError): robot.set_joints([float('nan')]*6)
def test_no_hardware_mode():
    assert client.put('/api/robot/joints',json={'joints':[0]*6,'mode':'hardware'}).status_code == 422
