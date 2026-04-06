import urllib2
import time
import json


test_data = {'id':2,"name":"111", "avatar":None, "summary":None, "courseNum":1, "jobNum":1, "tags":None, "start":"1989-02-13 00:00:00", "expired":"1989-02-13 00:00:00", "gameIp":"222", "status": 1}
test_data = {'id':2,"serverName":"dddd"};

requrl = "http://127.0.0.1:3000/hwcraft/schools?ac=update"
requrl = "http://127.0.0.1:3000/hwcraft/schools?ac=delete"
requrl = "http://127.0.0.1:3000/hwcraft/schools?ac=insert"
requrl = "http://127.0.0.1:3000/hwcraft/schools/assignServer"

jdata = json.dumps(test_data)
req = urllib2.Request(requrl, jdata)
req.add_header('Content-Type', 'application/json')
time01 = time.time();
response = urllib2.urlopen(req)
res= response.read()
time02 = time.time();

print res
print time02 -time01
