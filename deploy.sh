#!/bin/bash

cd /home/ubuntu/arc && git pull

cd /home/ubuntu/arc && docker compose build --no-cache

cd /home/ubuntu/arc && docker compose down && docker compose up -d

docker system prune --all -f
