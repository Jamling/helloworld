#!/bin/sh -x
DIR=`dirname $0`
USERDATA=$DIR"/userDir/*"

#echo $USERDATA
#echo $1

rm -rf $1/*
cp -r $USERDATA  $1

