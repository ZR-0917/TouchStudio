from abc import ABC, abstractmethod
from math import isfinite, pi
from threading import Lock

class RobotAdapter(ABC):
    @abstractmethod
    def read(self) -> list[float]: ...
    @abstractmethod
    def set_joints(self, joints: list[float]) -> list[float]: ...
    @abstractmethod
    def reset(self) -> list[float]: ...

class MockRobotAdapter(RobotAdapter):
    """Memory-only demonstration; limits are not hardware specifications."""
    def __init__(self):
        self._joints = [0.0] * 6
        self._lock = Lock()
    def read(self):
        with self._lock:
            return self._joints.copy()
    def set_joints(self, joints):
        if len(joints) != 6 or any(not isfinite(x) or abs(x) > pi for x in joints):
            raise ValueError("Expected six finite radians within demo limits ±pi")
        with self._lock:
            self._joints = list(joints)
            return self._joints.copy()
    def reset(self):
        return self.set_joints([0.0] * 6)
