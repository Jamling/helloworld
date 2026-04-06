#!/bin/sh
export MALLOC_ARENA_MAX=4
export CATALINA_BASE=`pwd`

#java -Xms512M -Xmx1G -verbose:gc  -XX:+PrintGCTimeStamps -XX:+PrintGCDetails -XX:NativeMemoryTracking=detail -Dio.netty.leakDetectionLevel=ADVANCED  -Dio.netty.allocator.numHeapArenas=0 -classpath "BungeeCord.jar:libs/*" net.md_5.bungee.Bootstrap

java -Xms512M -Xmx1G -verbose:gc  -XX:+PrintGCTimeStamps -XX:+PrintGCDetails -XX:NativeMemoryTracking=detail -Dio.netty.leakDetectionLevel=ADVANCED  -Dio.netty.allocator.numHeapArenas=0 -classpath "BungeeCord.jar:libs/*" net.md_5.bungee.Bootstrap
