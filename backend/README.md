# Daily Motivation Backend


A simple backend API for **Daily Motivation**, hosted on GitHub Container Registry (GHCR).

---

## **Prerequisites**
- [Docker](https://docs.docker.com/get-docker/) installed  
- Git installed  

---

## **Clone Repository**
```bash
git clone https://github.com/TD0961/daily-motivation-backend.git
cd daily-motivation/backend
node index.js

## **Pull Docker Imageand run**

docker pull ghcr.io/td0961/daily-motivation-backend:latest
# Run on default host port 4000
docker run -p 4000:4000 ghcr.io/td0961/daily-motivation-backend:latest

# Or use alternate host port if 4000 is busy
docker run -p 5000:4000 ghcr.io/td0961/daily-motivation-backend:latest
