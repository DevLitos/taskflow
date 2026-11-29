# TaskFlow

Aplicación de gestión de tareas (To-Do List) con operaciones CRUD.

- **Backend:** Python + FastAPI
- **Base de datos:** PostgreSQL
- **Frontend:** HTML, CSS y JavaScript vanilla
- **Contenedores:** Docker + Docker Compose
- **Tests:** Pytest

## Requisitos

- Docker y Docker Compose
- [uv](https://docs.astral.sh/uv/) (solo para ejecutar los tests)

## Cómo ejecutarlo

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/DevLitos/taskflow.git
   cd taskflow
   ```

2. Crear un archivo `.env` en la raíz del proyecto (es obligatorio, sin él la base de datos no arranca):

   ```env
   POSTGRES_DB=taskflow
   POSTGRES_USER=taskflow
   POSTGRES_PASSWORD=taskflow
   ```

3. Levantar la API y la base de datos:

   ```bash
   docker compose up -d --build
   ```

4. Abrir [http://localhost:8000](http://localhost:8000) en el navegador.

Para pararlo: `docker compose down`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/tasks` | Listar tareas |
| `POST` | `/tasks` | Crear una tarea |
| `GET` | `/tasks/{id}` | Obtener una tarea |
| `PATCH` | `/tasks/{id}/completed` | Marcar o desmarcar como completada |
| `PATCH` | `/tasks/{id}/name` | Cambiar el nombre |
| `DELETE` | `/tasks/{id}` | Eliminar una tarea |
| `GET` | `/health` | Comprobar que la API está activa |

Ejemplo de tarea:

```json
{
  "id": 1,
  "name": "Preparar entrevista técnica",
  "completed": false
}
```

La documentación interactiva de la API está en [http://localhost:8000/docs](http://localhost:8000/docs).

## Tests

```bash
uv sync
uv run pytest
```

El test comprueba que `GET /health` responde `200`. No necesita la base de datos.

## Estructura

```
src/taskflow/
  main.py                    # Aplicación FastAPI
  api/                       # Endpoints
  services/task_service.py   # Consultas SQL
  schemas/task.py            # Modelos Pydantic
  db/database.py             # Creación de la tabla
static/                      # Frontend (HTML, CSS, JS)
tests/                       # Tests con Pytest
compose.yaml                 # API + PostgreSQL
Dockerfile                   # Imagen de la API
```
