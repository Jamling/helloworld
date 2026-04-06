import urllib2
import time
import json


test_data = {'servername':"001","localpath":"/Users/michael/Code/WebstormProjects/HWCraftWebService/","ispriv":1}
requrl = "http://127.0.0.1:3000/hwcraft/server/save"

"""
test_data = {'servername':"001"}
requrl = "http://127.0.0.1:3000/hwcraft/server/delete"
"""

jdata = json.dumps(test_data)
req = urllib2.Request(requrl, jdata)
req.add_header('Content-Type', 'application/json')
time01 = time.time();
response = urllib2.urlopen(req)
res= response.read()
time02 = time.time();

print res
print time02 -time01
