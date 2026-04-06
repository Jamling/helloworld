import urllib2
import time
import json


test_data = {'domain':"official","username":"michael"}
###
requrl = "http://115.239.248.83:3000/hwcraft/user/update"
###
requrl = "http://127.0.0.1:3000/hwcraft/user/update"

jdata = json.dumps(test_data)
req = urllib2.Request(requrl, jdata)
req.add_header('Content-Type', 'application/json')
time01 = time.time();
response = urllib2.urlopen(req)
res= response.read()
time02 = time.time();

print res
print time02 -time01
