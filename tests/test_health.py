"""Test mínimo del endpoint de salud de la API."""

from fastapi.testclient import TestClient

from taskflow.main import app

# Sin usar "with", TestClient no ejecuta el lifespan,
# así que no hace falta PostgreSQL para este test.
client = TestClient(app)


def test_health_check():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}
