#!/bin/bash
# Run this on the RunPod Pod to install docker & run the stack via docker-compose
set -e

# Install Docker
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com -o get-docker.sh
  sh get-docker.sh
  sudo usermod -aG docker $USER || true
fi

# Create project dir
mkdir -p ~/opensearch-repo
cd ~/opensearch-repo

# Write docker-compose.yml (if not present)
if [ ! -f docker-compose.yml ]; then
  cat > docker-compose.yml <<'YAML'
version: '3.8'
services:
  opensearch-node1:
    image: opensearchproject/opensearch:2.14.0
    container_name: opensearch-node1
    environment:
      - discovery.type=single-node
      - bootstrap.memory_lock=true
      - "OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m"
      - plugins.security.disabled=true
    ulimits:
      memlock:
        soft: -1
        hard: -1
    volumes:
      - opensearch-data:/usr/share/opensearch/data
    ports:
      - "9200:9200"
      - "9600:9600"

  opensearch-dashboards:
    image: opensearchproject/opensearch-dashboards:2.14.0
    container_name: opensearch-dashboards
    environment:
      - OPENSEARCH_HOSTS=http://opensearch-node1:9200
    ports:
      - "5601:5601"
    depends_on:
      - opensearch-node1

volumes:
  opensearch-data:
YAML
fi

# Start services
docker compose up -d

# Wait for OpenSearch to be ready (simple loop)
echo "Waiting for OpenSearch to be available at http://localhost:9200 ..."
until curl -s http://localhost:9200 | grep -q "cluster_name"; do
  sleep 3
  echo -n "."
done
echo "\nOpenSearch is up."

# Prepare API service directory (if present)
if [ -d ~/repo/api ]; then
  echo "API folder detected in ~/repo/api - you may copy it to ~/opensearch-repo/api and build the API docker image."
fi

echo "Deployment script completed. Start API service manually or add an API docker-compose unit."
