import urllib2
import time
import json

#test_data = {'username':"hw000",'password':"d92953418ae2fbeffac1dccbff09cff5" }
test_data = {'username':"t00003",'password':"14e1b600b1fd579f47433b88e8d85291",'memberorder':None,'classroom':None, 'ip':None , 'schoolId': 2 }
#test_data = {'domain':"official",'username':"hw000",'password':"d92953418ae2fbeffac1dccbff09cff5", 'ip':"127.0.0.1",'memberorder':"99", 'classroom':"room00"}
#requrl = "http://115.239.248.83:3000/hwcraft/user/add" 
requrl = "http://127.0.0.1:3000/hwcraft/user/add" 
requrl = "http://127.0.0.1:3000/hwcraft/user/update" 

"""
test_data = {'domain':"official",'username':"hw000"}
test_data = {'domain':"official",'username':"t00003"}
#requrl = "http://115.239.248.83:3000/hwcraft/user/delete" 
requrl = "http://127.0.0.1:3000/hwcraft/user/delete" 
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
