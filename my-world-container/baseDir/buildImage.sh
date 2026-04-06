#!/bin/bash

set -e

echo "start downloading spigotserver"

cd spigot
rm -rf spigotserver
git clone git@gitee.com:michael.destiny/HWSpigotServer.git spigotserver
cd -

echo "start downloading spigotserver"
cd bungee
cd -

echo "start creating bungee image."

# remove bungee image.
value=`docker images | grep -i 'hwbungeecord.*v1.0.0'` || true
if [ -n "$value" ];then
  docker rmi hwbungeecord:v1.0.0
fi

cd bungee
docker build -f Dockerfile -t hwbungeecord:v1.0.0 .
cd -

echo "start creating hwnode image."

# remove node image.
value=`docker images | grep -i 'hwnode-base.*v3.0.0'` || true
if [ -n "$value" ];then
  docker rmi hwnode-base:v3.0.0 || true
fi

cd node
docker build -f Dockerfile_node   -t hwnode-base:v3.0.0 .
cd -

echo "start creating spigot image."
#create spigot image.

value=`docker images | grep -i 'hwspigot-base.*v1.0.1'` || true
if [ -n "$value" ];then
  docker rmi hwspigot-base:v1.0.1 || true
fi

cd spigot
docker build -f Dockerfile_spigot -t hwspigot-base:v1.0.1 .
cd -
