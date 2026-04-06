let express = require('express');
let router = express.Router();
let log4js = require('log4js');
let fs = require('fs');
let path = require('path');

let log = log4js.getLogger('hwcode');

let hwdb = require('../database/hwdb');
let utils = require('../libs/utils');
let baseEnv = require('../runtime');

const {RedisHelper} = require('../libs/redis_helper');

let temp_code_reg=/temp_.+_.+/;

let addCode = function(codename,code) {
    if(code.indexOf('hwTimeStart')>0 || utils.isEmpty(code) || utils.isEmpty(codename))
        return code;
    let final_code = "command('"+codename+"',";
    final_code += "function ( parameters, playe ) {\n";
    final_code += "  var env = function() {\n";
    final_code += "    this.hwTimeStart = new Date().getTime();\n";
    final_code += "    var player=playe;\n";
    final_code += "    " + code + "\n";
    final_code += "    main.call(this);\n ";
    final_code += "  }\n";
    final_code += "  env.call({});\n ";
    final_code += "});\n";
    return final_code;
}

let createUserScript = function(username, title, codename, code) {
    let targetDir = path.join(baseEnv.CodeDir, username);
    if(!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
    }

    let fileName = encodeURI(title) + '_' + codename + '.js';

    fs.writeFile(path.join(targetDir, fileName), code, function(error) {
        if(error) {
            console.error(error);
            log.error(error) ;
        }
    });
}

let deleteUserScript = function(username, title, codename) {
    let targetDir = path.join(baseEnv.CodeDir, username);

    if(!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
    }

    let fileName = encodeURI(title) + '_' + codename + '.js';
    let childPath = path.join(targetDir, fileName);
    //console.log("remove:" + childPath);
    if(fs.existsSync(childPath)) {
        //console.log("remove yes:" + childPath);
        fs.unlinkSync(childPath);
    }
}



router.post('/update', function(req, res, next) {
    let body = req.body;
    let username = body['username'].trim();
    let cid = body['cid'];
    let codename = body['codename'];
    let title = body['codesubject'];
    if (utils.isEmpty(title)) {
        title = 'tmp';
    }

    title.replace('_', '@');
    let code = body['code'];
    code = addCode(codename,code);
    if(!username || !codename || !code || !cid) {
        body['error'] = 'missing attribute.';
        log.error(JSON.stringify(body));
        res.json({'status': 500, 'error' : JSON.stringify(body)});
        return ;
    }

    if(temp_code_reg.test(codename)) {
        createUserScript(username, title, codename, code);

        let codeInfo = {};
        codeInfo['codeid'] = cid;
        codeInfo['username'] = username;
        codeInfo['codename'] = codename;
        codeInfo['codetitle'] = title;
        codeInfo['code'] = code;

        RedisHelper.saveCraftCode(codeInfo, {
            onError:(msg)=>{
                log.info('failed in removeCraftCode' + msg);
            },
            onSuccess:(msg)=>{
                log.info('success in removeCraftCode' + msg);
            }
        });
        res.json({'status': 200, 'msg' : 'success'});
        return ;
    }

    hwdb.getUserInfoByName(username)
        .then((rows)=>{
            if(rows.length > 0) {
                hwdb.getCodeByCid(cid)
                    .then((rows)=>{
                        if(rows.length > 0) {
                            let codeInfo = rows[0];

                            let oldFile = path.join(baseEnv.CodeDir, username, encodeURI(codeInfo['codetitle']) + '_' + codeInfo['codename'] + '.js');

                            codeInfo['codeid'] = cid;
                            codeInfo['username'] = username;
                            codeInfo['codename'] = codename;
                            codeInfo['codetitle'] = title;
                            codeInfo['code'] = code;

                            RedisHelper.saveCraftCode(codeInfo, {
                                onError:(msg)=>{
                                    log.info('failed in removeCraftCode' + msg);
                                },
                                onSuccess:(msg)=>{
                                    log.info('success in removeCraftCode' + msg);
                                }
                            });

                            hwdb.updateCodeInfo(codeInfo)
                                .then((rows)=>{
                                    if(fs.existsSync(oldFile)) {
                                        fs.unlinkSync(oldFile);
                                    }

                                    let fileName = encodeURI(title) + '_' + codename + '.js';
                                    createUserScript(username, title, codename, code);
                                    baseEnv.codes[username+ '_' + cid] = fileName;
                                    res.json({'status':200, 'msg':'success'});
                                })
                                .catch((err)=>{
                                    log.error(err);
                                    res.json({'status':500, 'msg':err});
                                })
                            ;
                        }
                        else {
                            let codeInfo = {};
                            codeInfo['codeid'] = cid;
                            codeInfo['username'] = username;
                            codeInfo['codename'] = codename;
                            codeInfo['codetitle'] = title;
                            codeInfo['code'] = code;

                            RedisHelper.saveCraftCode(codeInfo, {
                                onError:(msg)=>{
                                    log.info('failed in removeCraftCode' + msg);
                                },
                                onSuccess:(msg)=>{
                                    log.info('success in removeCraftCode' + msg);
                                }
                            });

                            hwdb.addCodeInfo(codeInfo)
                                .then(()=>{
                                    let fileName = encodeURI(title) + '_' + codename + '.js';
                                    createUserScript(username, title, codename, code);
                                    baseEnv.codes[username+ '_' + cid] = fileName;

                                    res.json({'status':200, 'msg':'success'});
                                })
                                .catch((err)=>{
                                    log.error(err);
                                    res.json({'status':500, 'msg': err});
                                })
                        }
                    })
                    .catch((err) =>{
                        log.error(err);
                        res.json({'status': 500, 'msg': err});
                    });
            }
            else {
                log.error('user not found:' + username);
                res.json({'status': 500, 'msg': 'user not found'});
            }
        })
        .catch((err)=>{
            log.error(err);
            res.json({'status': 500, 'msg':err});
        })
});

router.post('/delete', function(req, res, next) {
    let body = req.body;
    let cid = body['cid'];
    let username = body['username'].trim();
    var codename = body['codename'];
    var title = body['codesubject'];

    if (utils.isEmpty(title)) {
        title = 'tmp';
    }

    if(!username || !cid) {
        body['error'] = 'miss attributes';
        log.error(JSON.stringify(body));
        res.json(body);
        return ;
    }

    if(temp_code_reg.test(codename)) {
        deleteUserScript(username, title, codename);

        RedisHelper.removeCraftCode({cid:cid, username: username, codename: codename, title:title}, {
            onError:(msg)=>{
                log.info('failed in removeCraftCode' + msg);
            },
            onSuccess:(msg)=>{
                log.info('success in removeCraftCode' + msg);
            }
        });
        res.json({'status': 200, 'msg' : 'success'});
        return ;
    }

    hwdb.getUserInfoByName(username)
        .then((rows)=>{
            if(rows.length > 0) {
                hwdb.deleteCodeByIdAndName(cid, username)
                    .then((rows)=>{
                        let targetDir = path.join(baseEnv.CodeDir, username);
                        let oldCodeName = baseEnv.codes[username + '_' + cid];
                        if(null != oldCodeName && fs.existsSync(targetDir)) {
                            let oldFile = path.join(targetDir, oldCodeName);
                            baseEnv.codes[username + '_' + cid] = null;
                            fs.unlinkSync(oldFile);
                        }

                        RedisHelper.removeCraftCode({cid:cid, username: username, codename: codename, title:title}, {
                            onError:(msg)=>{
                                log.info('failed in removeCraftCode' + msg);
                            },
                            onSuccess:(msg)=>{
                                log.info('success in removeCraftCode' + msg);
                            }
                        });

                        res.json({'status':200, 'msg': 'success'});

                    })
                    .catch((err) =>{
                        log.error(err);
                        res.json({'status':500, 'msg':err});
                    });
            }
            else {
                log.error('no such user: ' +  username);
                res.json({'status': 500, 'msg':'no such user'});
            }
        })
        .catch((err) => {
            log.error(err);
            res.json({'status': 500, 'msg':err});
        });
});

router.post('/batchDelete', function(req, res, next) {
    let body = req.body;
    let list = body['codeList'];
    if(!list) {
        body['error'] = 'miss attributes codeList';
        log.error(JSON.stringify(body));
        res.json(body);
        return ;
    }
    for( let obj of list) {
        let cid = obj['cid'];
        let username = obj['username'].trim();
        let codename = obj['codename'];
        let title = obj['codesubject'];

        if (utils.isEmpty(title)) {
            title = 'tmp';
        }

        if(!username || !cid) {
            continue;
        }

        if(temp_code_reg.test(codename)) {
            deleteUserScript(username, title, codename);
            RedisHelper.removeCraftCode({cid:cid, username: username, codename: codename, title:title}, {
                onError:(msg)=>{
                    log.info('failed in removeCraftCode' + msg);
                },
                onSuccess:(msg)=>{
                    log.info('success in removeCraftCode' + msg);
                }
            });
            continue;
        }

        hwdb.getUserInfoByName(username)
            .then((rows)=>{
                if(rows.length > 0) {
                    hwdb.deleteCodeByIdAndName(cid, username)
                        .then((rows)=>{
                            let targetDir = path.join(baseEnv.CodeDir, username);
                            let oldCodeName = baseEnv.codes[username + '_' + cid];
                            if(null != oldCodeName && fs.existsSync(targetDir)) {
                                let oldFile = path.join(targetDir, oldCodeName);
                                baseEnv.codes[username + '_' + cid] = null;
                                fs.unlinkSync(oldFile);
                            }

                            RedisHelper.removeCraftCode({cid:cid, username: username, codename: codename, title:title},{
                                onError:(msg)=>{
                                    log.info('failed in removeCraftCode' + msg);
                                },
                                onSuccess:(msg)=>{
                                    log.info('success in removeCraftCode' + msg);
                                }
                            });

                        })
                        .catch((err) =>{
                            log.error(err);
                        });
                }
                else {
                    log.error('no such user: ' +  username);
                }
            })
            .catch((err) => {
                log.error(err);
            });
    }
    res.json({'status': 200, 'msg' : 'success'});
});


router.post('/userQuit', function(req, res, next) {
    let body = req.body;
    let username = body['userName'].trim();
    if(!username) {
        body['error'] = 'miss attribute';
        log.error(JSON.stringify(body));
        res.json(body);
        return ;
    }

    let targetDir = path.join(baseEnv.CodeDir, username);
    if(fs.existsSync(targetDir)) {

        let jss = fs.readdirSync(targetDir);
        for(let i = 0; i < jss.length; i++) {
            if(temp_code_reg.test(jss[i])) {
                let childPath = path.join(targetDir, jss[i]);
                fs.unlinkSync(childPath);
            }
        }
    }

    res.json({'status':200, 'msg':'success'});

});


router.post('/genUniqueID', function(req, res, next) {
    hwdb.getSeedId()
        .then((rows)=>{
            if(rows.length > 0) {
                let id = rows[0].seed;
                res.json({'status':200, 'msg': 'success','id':id});
            }else{
                log.error(err);
                res.json({'status':500, 'msg':'empty set'});
            }

        })
        .catch((err) =>{
            log.error(err);
            res.json({'status':500, 'msg':err});
        });

});

/* GET users listing. */
router.all('/', function(req, res, next) {
    res.send('mccode respond with a resource');
});

module.exports = router;
