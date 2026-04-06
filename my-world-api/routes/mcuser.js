let express = require('express');
let router = express.Router();
let log4js = require('log4js');
let path = require('path');
let fs = require('fs');

let log = log4js.getLogger('hwuser');
let utils = require('../libs/utils');

let hwdb = require('../database/hwdb.js');

let baseEnv = require('../runtime');
let childProcess = require('child_process');

const {RedisHelper} = require('../libs/redis_helper');
const { MojangAPI } = require('../libs/mojang_helper');
let mojangclient = new MojangAPI();


function prepareForUserDir(username) {
    let targetDir = path.join(baseEnv.UserDir, username);

    if(!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
    }
    childProcess.exec('sh ' +  baseEnv.UserConfigShell + ' \'' + targetDir + '\'',
        function(error, stdout, stderr) {
            if(error) {
                log.error(error);
            }
        }
    );
}

function deleteUserDir(username) {
    var targetDir = path.join(baseEnv.UserDir, username);
    if(fs.existsSync(targetDir)) {
        utils.deleteAll(targetDir);
    }
}

router.post('/bindMojang', function(req, res, next){
    let body = req.body;
    let username = body['username'] && body['username'].trim();
    let mojangName = body['mojangname'] && body['mojangname'].trim();

    if(!username || !mojangName) {
        log.error("missing attribute to bindMojang:");
        res.json({"status": 500, "message":JSON.stringify(body)});
        return ;
    }

    mojangclient.getUUIDOfUserName(mojangName, {
        onError:(error)=>{
            log.error("failed to bindMojang with:" + error);
            res.json({"status": 500, "message":JSON.stringify(body)});
        },
        onSuccess:(data)=>{
            console.info(data);
            if(data['id']) {
                RedisHelper.bindMojangUUID(data['id'], username, {
                    OnError:(err)=>{
                        log.error('failed to bindMojang in redis:uuid:<' + data['id'] + '>\tusername:<'+ username + '> with error:' + err + '');
                        res.json({"status": 500, "message":'failed to bindMojang in redis:uuid'});
                    },
                    onSuccess:(msg)=>{
                        log.info('success to bindMojang in redis:' + msg);
                        res.json({"status": 200, "message":"success"});
                    }
                });
            }
            else{
                log.error('failed to bindMojang in redis:' + data);
                res.json({"status": 500, "message":'missing userinfo in mojang'});
            }
        }
    });
});

/* GET users listing. */
router.post('/add', function(req, res, next) {
    let body = req.body;
    let username = body['username'].trim();
    let password = body['password'].trim();
    let ip = body['ip'];
    let salt = body['salt'];
    let memberorder = body['memberorder'] || 0;
    let classroom = body['classroom'];
    let deadline = body['deadline'];
    let usertype = body['usertype'];
    let buytime = body['buytime'];
    let isadmin = body['isadmin'];
    let servername = body['servername'];
    let schoolid = (typeof body['schoolId'] === "undefined")? -1 : body['schoolId'];

    if(utils.isEmpty(ip)) {
        ip = '127.0.0.1';
    }
    else {
        ip = ip.trim();
    }

    if(utils.isEmpty(deadline)) {
        deadline = 0;
    }
    if(utils.isEmpty(usertype)) {
        usertype = 0;
    }
    if(utils.isEmpty(buytime)) {
        buytime = 0;
    }
    if(utils.isEmpty(isadmin)) {
        isadmin = 0;
    }
    if(utils.isEmpty(servername)) {
        servername = '';
    }

    if(utils.isEmpty(classroom)) {

        if(schoolid) {
            classroom = baseEnv.schoolInfos['' + schoolid];
            if(utils.isEmpty(classroom)) {
                classroom = "";
            }
        }
        else{
            classroom = "";
        }
    }
    else {
        classroom = classroom.trim();
    }

    deadline *= 1000;

    if(!username|| memberorder < 0) {
        body['msg'] = 'request content error.';
        log.error("missing attribute:" + JSON.stringify(body));
        res.json({"status": 500, "message":JSON.stringify(body)});
        throw JSON.stringify(body);
    }

    hwdb.getUserInfoByName(username)
        .then(
            (rows) => {
            if(rows.length > 0) {
                let user = rows[0];
                //try to update it.
                user.password = password;
                user.ip = ip;
                user.salt = salt;
                user.memberorder = memberorder;
                user.classroom = classroom;
                user.deadline = deadline;
                user.usertype = usertype;
                user.buytime = buytime;
                user.isadmin = isadmin;
                user.servername = servername;

                if(schoolid != -1) {
                    user.schoolid = schoolid;
                }

                hwdb.updateUserInfo(user)
                    .then((rows)=>{
                        res.json({"status": 200, "message":"success"});
                    })
                    .catch((err)=>{
                        log.error(err);
                        res.json({'status': 500, 'msg':err});
                    });
            }
            else {
                let user = {};
                user.username = username;
                user.password = password;
                user.ip = ip;
                user.salt = salt;
                user.memberorder = memberorder;
                user.classroom = classroom;
                user.deadline = deadline;
                user.usertype = usertype;
                user.buytime = buytime;
                user.isadmin = isadmin;
                user.servername = servername;
                user.schoolid = schoolid == -1? 0 : schoolid;
                hwdb.addUserInfo(user)
                    .then((rows) => {
                        prepareForUserDir(username);
                    })
                    .catch((err) => {
                        log.error(err);
                    })
                    .then(()=>{
                        res.json({"status": 200, "msg":"success"});
                    })
            }
        })
});

router.post('/update', function(req, res, next) {
    let body = req.body;
    let username = body['username'].trim();
    let memberorder = body['memberorder'];
    let classroom = body['classroom'];
    let deadline = body['deadline'];
    let buytime = body['buytime'];
    let isadmin = body['isadmin'];
    let servername = body['servername'];
    let usertype = body['usertype'];
    let schoolid = (typeof body['schoolId'] === "undefined")? -1 : body['schoolId'];

    if(null == memberorder) {
        memberorder = 0;
    }
    if(null == deadline) {
        deadline = 0;
    }
    if(null == buytime) {
        buytime = 0;
    }
    if(null == isadmin) {
        isadmin = 0;
    }
    if(null == usertype) {
        usertype = 0;
    }
    if(null == servername) {
        servername = '';
    }
    buytime *= 1000;
    deadline *= 1000;

    if(utils.isEmpty(classroom)) {
        if(!utils.isEmpty(schoolid)) {
            classroom = baseEnv.schoolInfos[schoolid];
            if(utils.isEmpty(classroom)) {
                classroom = "";
            }
        }
        else{
            classroom = "";
        }
    }
    else {
        classroom = classroom.trim();
    }

    if(!username|| memberorder < 0) {
        body['msg'] = 'request content error.';
        log.error(JSON.stringify(body));
        res.json({'status': 500, 'msg': JSON.stringify(body)})
        return ;
    }
    hwdb.getUserInfoByName(username)
        .then((rows) => {
            if (rows .length > 0) {
                let user = rows[0];
                user.memberorder = memberorder;
                user.classroom = classroom;
                user.deadline = deadline;
                user.buytime = buytime;
                user.isadmin = isadmin;
                user.servername = servername;
                user.usertype = usertype;
                if(schoolid != -1) {
                    user.schoolid = schoolid;
                }
                hwdb.updateUserInfo(user)
                    .then((rows)=>{
                        res.json({'status': 200, 'msg':"sucess"});
                    })
            }
            else {
                log.error('no user is available.' + username);
                res.json({'status': 500, 'msg':'no user is available.' + username});
            }
        })
});

router.post('/resetPsw', function(req, res, next) {
    let body = req.body;
    let username = body['username'].trim();
    let password = body['password'];

    if(!username|| !password) {
        body['error'] = "miss attributes.";
        throw JSON.stringify(body);
    }
    hwdb.getUserInfoByName(username)
        .then((rows)=>{
            if (rows.length > 0) {
                let user = rows[0];
                user['password'] = password;
                hwdb.updateUserInfo(user)
                    .then((rows)=>{
                        res.json({'status': 200, 'msg':"sucess"});
                    })
            }
            else {
                log.error("no such user:" + username);
                res.json({'status': 500, 'msg':'no such user'});
            }
        })
});

router.post('/delete', function(req, res, next) {
    let body = req.body;
    let username = body['username'].trim();
    if(utils.isEmpty(username)) {
        throw JSON.stringify(body);
    }
    hwdb.getUserInfoByName(username)
        .then((rows)=>{
            if(rows.length > 0) {
                hwdb.deleteUserInfo(username)
                    .then((rows)=>{
                        //
                        deleteUserDir(username);
                        hwdb.deleteCodeByUsername(username)
                            .then((rows)=>{
                                log.info("delete from code.")
                            }).catch((err) => {
                                log.error(err);
                            })
                            .then(()=>{
                                res.json({'status': 200, "msg":"sucess"})
                            });
                    })
            }
        })
});

router.all('/', function(req, res, next) {
    res.send('hwuser respond with a resource');
});

module.exports = router;
