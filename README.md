# Open-Source Information Retrieval Course Repository (Milestone 2)

This repository contains ready-to-run files to deploy an OpenSearch-based course repository for the Myissues Ecosystem.

## What is included
- `docker-compose.yml` : OpenSearch + OpenSearch Dashboards stack (single-node)
- `api/` : a small Node.js API to create and search documents (`/index`, `/search`)
- `deploy/deploy_runpod.sh` : convenience script to install Docker and start the stack on a fresh RunPod pod
- `.env.example` : environment variables for the API

## Quick start (local or RunPod)
1. Copy this repo to your RunPod pod or EC2 instance.
2. Run `bash deploy/deploy_runpod.sh` to install Docker and start OpenSearch.
3. Start the API service:
   - Option A: run locally on the pod (requires Node):
     ```bash
     cd api
     npm install
     npm run seed   # create index and add sample document
     npm start
     ```
   - Option B: build a docker image for the API and run it (see deploy script notes).
4. Visit OpenSearch Dashboards at `http://<POD_IP>:5601` and OpenSearch API at `http://<POD_IP>:9200`.
5. Use the API endpoint `POST /search` to query the `courses` index.

## Notes & next steps
- Security: the docker-compose disables opensearch security for simplicity in the PoC. For production, enable security plugin and protect endpoints.
- Vector search & embeddings: next milestone can add a vector DB (Weaviate/Milvus) or embeddings pipeline for semantic search.
- Persistence: the compose includes a named volume `opensearch-data` which persists data across container restarts; ensure RunPod persistent storage is mounted appropriately.
