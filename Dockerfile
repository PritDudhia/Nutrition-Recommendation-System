# ─────────────────────────────────────────────
# Stage 1: Build React frontend
# ─────────────────────────────────────────────
FROM node:20-alpine AS frontend-builder
WORKDIR /app
COPY react_frontend/package.json react_frontend/package-lock.json ./
RUN npm install
COPY react_frontend/ ./
RUN npm run build

# ─────────────────────────────────────────────
# Stage 2: Final image — Python + Nginx + Supervisor
# ─────────────────────────────────────────────
FROM python:3.12-slim

# System deps: nginx, supervisor, curl
RUN apt-get update && apt-get install -y --no-install-recommends \
    nginx supervisor curl \
    && rm -rf /var/lib/apt/lists/*

# ── Python backend ──
RUN mkdir -p /app/backend /app/Data
COPY FastAPI_Backend/requirements.txt /app/backend/requirements.txt
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -r /app/backend/requirements.txt
COPY FastAPI_Backend/ /app/backend/
COPY Data/ /app/Data/

# ── React frontend (built in stage 1) ──
COPY --from=frontend-builder /app/dist /usr/share/nginx/html

# ── Nginx config ──
COPY hf_nginx.conf /etc/nginx/sites-enabled/default
RUN rm -f /etc/nginx/sites-enabled/default.bak

# ── Supervisor config ──
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# HF Spaces requires port 7860
EXPOSE 7860

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
