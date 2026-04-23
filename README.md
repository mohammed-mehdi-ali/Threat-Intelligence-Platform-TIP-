# 🛡️ Threat Intelligence Platform (TIP)

A **production-grade, containerized cybersecurity platform** that aggregates, analyzes, and visualizes Indicators of Compromise (IoCs) — comparable to enterprise tools like [MISP](https://www.misp-project.org/) and [OpenCTI](https://www.opencti.io/).

![Dashboard](https://img.shields.io/badge/Status-Active-brightgreen) ![Java](https://img.shields.io/badge/Java-17-orange) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-green) ![React](https://img.shields.io/badge/React-19-blue) ![Python](https://img.shields.io/badge/Python-3.10-yellow) ![Docker](https://img.shields.io/badge/Docker-Compose-blue)

---

## 🏗️ Architecture

```
┌─────────────┐     ┌─────────────────┐     ┌──────────────┐
│   React UI  │────▶│  Spring Boot    │◀────│  Python      │
│   (Vite)    │     │  REST API       │     │  Worker      │
│   Port 3000 │     │  Port 8080      │     │  (Daemon)    │
└─────────────┘     └────────┬────────┘     └──────────────┘
                             │
                    ┌────────▼────────┐
                    │  PostgreSQL 15  │
                    │  Port 5432      │
                    └─────────────────┘
```

| Service | Technology | Role |
|---------|-----------|------|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, Recharts, @xyflow/react | Interactive dashboard & threat graph |
| **Backend** | Java 17, Spring Boot 3, Spring Data JPA | REST API, risk scoring, alert generation |
| **Worker** | Python 3.10, Requests | Automated threat data ingestion |
| **Database** | PostgreSQL 15 | Persistent indicator & relationship storage |
| **Infra** | Docker Compose | Multi-service orchestration |

---

## ✨ Features

### 📊 Security Dashboard
Real-time overview with threat activity timeline (area chart), intelligence source breakdown (pie chart), and key risk metrics.

### 🖥️ Indicators of Compromise (IoC) Table
Searchable, filterable table displaying all captured IPs, URLs, domains, and hashes with color-coded risk scores.

### 🚨 Automated Alert System
Backend engine automatically generates HIGH and MEDIUM alerts when indicator risk scores exceed configurable thresholds.

### 🧠 Threat Relationship Graph
Interactive, force-directed graph visualizing connections between indicators:
- **IP → Domain** (RESOLVES_TO)
- **Domain → URL** (HOSTS)  
- **URL → Hash** (DELIVERS)

Color-coded nodes (🔵 IP, 🟡 Domain, 🟢 URL, 🟣 Hash), animated edges, minimap, zoom/pan, and type filtering.

### ⚙️ Risk Scoring Engine
Custom algorithm that scores indicators based on source reliability, re-occurrence frequency, and threat type — with automatic alert escalation.

---

## 🚀 Quick Start

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running

### Launch
```bash
git clone https://github.com/mohammed-mehdi-ali/Threat-Intelligence-Platform-TIP-.git
cd Threat-Intelligence-Platform-TIP-
docker-compose up --build -d
```

### Access
| Service | URL |
|---------|-----|
| **Dashboard** | [http://localhost:3000](http://localhost:3000) |
| **API** | [http://localhost:8080/api/indicators](http://localhost:8080/api/indicators) |

> The Python worker will automatically begin ingesting threat data within 15 seconds of startup.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/indicators` | Fetch all indicators |
| `POST` | `/api/indicators` | Create/update an indicator |
| `GET` | `/api/alerts` | Fetch all alerts (newest first) |
| `GET` | `/api/graph` | Fetch graph nodes & edges |
| `POST` | `/api/relationships` | Create a relationship |
| `POST` | `/api/auth/login` | Get authentication token |

---

## 📁 Project Structure

```
├── docker-compose.yml
├── backend/                    # Spring Boot API
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/threatintel/platform/
│       ├── model/              # JPA Entities
│       ├── repository/         # Data Access Layer
│       ├── service/            # Business Logic & Risk Scoring
│       ├── controller/         # REST Endpoints
│       └── config/             # Security Configuration
├── frontend/                   # React Dashboard
│   ├── Dockerfile
│   ├── package.json
│   └── src/components/         # Dashboard, Indicators, Alerts, GraphView
├── worker/                     # Python Ingestion Worker
│   ├── Dockerfile
│   ├── requirements.txt
│   └── worker.py
└── docs/
```

---

## 🛠️ Management Commands

```bash
# View logs
docker logs -f threat-intel-platform-backend-1

# Restart a service
docker-compose restart backend

# Rebuild after changes
docker-compose up --build -d

# Stop (keep data)
docker-compose down

# Full reset (wipe database)
docker-compose down -v && docker-compose up --build -d
```

---

## 🗺️ Roadmap

- [ ] JWT Authentication with BCrypt
- [ ] Real-time WebSocket alerts
- [ ] Email notifications for critical threats
- [ ] Live threat feeds (AbuseIPDB, URLHaus APIs)
- [ ] STIX/TAXII format support
- [ ] Role-based access control
- [ ] Export reports (PDF/CSV)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Mohammed Mehdi Ali**  
Cybersecurity Engineer | Luxembourg  
[GitHub](https://github.com/mohammed-mehdi-ali) · [LinkedIn](https://www.linkedin.com/in/mohammed-mehdi-ali/)
