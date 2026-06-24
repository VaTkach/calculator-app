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


def test_subtract_positive_numbers():
    response = client.post("/subtract", json={"a": 10, "b": 4})
    assert response.status_code == 200
    assert response.json() == {"result": 6.0}


def test_subtract_resulting_in_negative():
    response = client.post("/subtract", json={"a": 3, "b": 5})
    assert response.status_code == 200
    assert response.json() == {"result": -2.0}


def test_subtract_with_zero():
    response = client.post("/subtract", json={"a": 7, "b": 0})
    assert response.status_code == 200
    assert response.json() == {"result": 7.0}
