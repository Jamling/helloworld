import urllib2
import time
import json

"""
test_data = {'domain':"official",'cid':'200',"codename":"temp_34_c193","username":"michael","code":"aaadsakdjajdakjdakjsdasdjksaljdsskajdajdksajdskjaldjsaldjaskljdksajdkajsldjsakdjkajdklajdkajdkajdlkajldjaljdkaljdalkjdlakjdkaljdajdlajdladjaldjajdkasljdlkajdlajdaljdaljdaljdaljdaljdaljdkajdkajdkasjdksjakdjaldjsakjdkaljdksajkdsjalkjdlkajdakjsdjkasdjaldjksajdksajdlajdkjsafhjfsddkjdksajdlajskdjalkdjaljdlasjdkasjdkasjdklasjdsjadjadjasjdaljdaljdasjdkajdksjakldjkasjdksajdksajdkajdkjaldjsalkdjskajdlskajdkjaskdjsakdjklsafkhfksjdkjskadjksadjksajdkasjdkajdkasjdksajdksfhksjdkasjdkajkdjsakdjksajdksajsfhskdhashdjsafjkhdjshakdjksajdkajdksjakdjsakjdkasjdksahfhsjhdkjaskdjasjdaskjdkasjdksajdksjadkjaskjdkajdkajsdjadjadjakjk"}
requrl = "http://127.0.0.1:3000/hwcraft/code/update" 
#requrl = "http://115.239.248.83:3000/hwcraft/code/update" 
"""

test_data = {'domain':"official",'cid':'200',"codename":"temp_34_c193","username":"michael"}
requrl = "http://127.0.0.1:3000/hwcraft/code/delete" 
#requrl = "http://115.239.248.83:3000/hwcraft/code/delete" 

jdata = json.dumps(test_data)  
req = urllib2.Request(requrl, jdata)
req.add_header('Content-Type', 'application/json')
time01 = time.time();
response = urllib2.urlopen(req)
res= response.read()
time02 = time.time();

print res
print time02 -time01
