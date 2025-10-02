# Copilot Instructions for OpenSearch Repository

## Project Overview
This repository deploys an OpenSearch-based course repository for the Myissues Ecosystem. It includes:
- `docker-compose.yml`: Defines OpenSearch and OpenSearch Dashboards services (single-node, security disabled for PoC).
- `api/`: Node.js Express API for indexing and searching documents in OpenSearch (`/index`, `/search`, `/health`).
- `deploy/deploy_runpod.sh`: Script for setting up Docker and running the stack on RunPod.

## Architecture & Data Flow
- **OpenSearch** runs as a single node (no security by default) and persists data in a named volume (`opensearch-data`).
- **API** communicates with OpenSearch via HTTP (default: `http://localhost:9200`).
- **Endpoints:**
  - `POST /index`: Index a document (must include `id` field).
  - `POST /search`: Multi-field search (`title`, `tags`, `content`).
  - `GET /health`: Cluster health check.
- **Seed Script:** `npm run seed` creates the index with mapping and adds a sample document.

## Developer Workflows
- **Start stack (local/RunPod):**
  1. Run `bash deploy/deploy_runpod.sh` (on pod/VM) to install Docker and start OpenSearch.
  2. Start API: `cd api; npm install; npm run seed; npm start`.
- **Environment Variables:**
  - See `.env.example` for API config (`OPENSEARCH_URL`, `INDEX_NAME`, `PORT`).
- **Testing:** No formal test suite; verify endpoints with curl or Postman.
- **Persistence:** Data survives container restarts via `opensearch-data` volume.

## Conventions & Patterns
- **Document IDs:** All indexed documents require an `id` field.
- **Mappings:** See `seed.js` for index schema (text/keyword/date fields).
- **Error Handling:** API returns JSON error messages; OpenSearch errors are surfaced directly.
- **Security:** Disabled for PoC; enable security for production.

## Integration Points
- **External:**
  - OpenSearch (HTTP API)
  - OpenSearch Dashboards (web UI at port 5601)
- **API Dockerization:** Not included by default; see deploy script for notes on building API image.

## Key Files
- `api/api.js`: Express API logic
- `api/seed.js`: Index creation and sample doc
- `docker-compose.yml`: Service definitions
- `deploy/deploy_runpod.sh`: Automated setup
- `.env.example`: API config template

---
**For AI agents:**
- Always check for required fields (`id`) when indexing.
- Use provided endpoints and mappings; do not invent new ones without updating all relevant files.
- Reference `README.md` for quickstart and architecture notes.
- If adding features, update this file and `README.md` with new conventions.
