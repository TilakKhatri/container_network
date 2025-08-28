## Docker Network Practical

Two microservices behind Nginx:
- Ironman (Node/Express) exposes `/ask-thor` and calls Thor
- Thor (Flask) exposes `/greet`

Nginx fronts both and routes requests by path.

### Prerequisites
- Docker and Docker Compose

### Run
```bash
docker compose up -d --build
```

### Endpoints (via Nginx on localhost:80)
- POST `/ask-thor` → Ironman calls Thor
```bash
curl -X POST http://localhost/ask-thor \
  -H "Content-Type: application/json" \
  -d '{"name":"Tilak"}'
```

- POST `/greet` → Directly to Thor
```bash
curl -X POST http://localhost/greet \
  -H "Content-Type: application/json" \
  -d '{"name":"Tilak"}'
```

### Notes
- Internal service names: `ironman:3000`, `thor:8000`
- Nginx config: `nginx/nginx.conf`
- Compose network: `avengers_net`

