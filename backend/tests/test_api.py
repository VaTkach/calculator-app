from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_add_positive_numbers():
    response = client.post("/add", json={"a": 5, "b": 3})
    assert response.status_code == 200
    assert response.json() == {"result": 8.0}


def test_add_with_zero():
    response = client.post("/add", json={"a": 0, "b": 5})
    assert response.status_code == 200
    assert response.json() == {"result": 5.0}


def test_add_negative_numbers():
    response = client.post("/add", json={"a": -2, "b": -3})
    assert response.status_code == 200
    assert response.json() == {"result": -5.0}
