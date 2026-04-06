#!/bin/bash

#needed by redis 
value=`docker images | grep -i 'redis.*5.0-32bit'` || true
if [ -z "$value" ];then
  docker pull redis:5.0-32bit
fi

#needed by mysql
value=`docker images|grep -i 'mysql.*5.5'` || true
if [ -z "$value" ];then
  docker pull mysql:5.5
fi

#needed by hwcraftWebservice
value=`docker images|grep -i 'node.*10.15.1'` || true
if [ -z "$value" ];then
  docker pull node:10.15.1
fi


#needed by bungee
value=`docker images | grep -i 'openjdk.*8-jdk'` || true
if [ -z "$value" ];then
  docker pull openjdk:8-jdk
fi
