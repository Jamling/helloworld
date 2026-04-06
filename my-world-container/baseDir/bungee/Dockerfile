FROM openjdk:8-jdk
RUN echo "start in helloworld"
ENV LANG C.UTF-8
RUN mkdir -p /data/Helloworld
WORKDIR /data/Helloworld/
COPY BungeeCord  BungeeCord
RUN apt-get update && apt-get install -y vim telnet
