let express = require('express');
let router = express.Router();
let log4js = require('log4js');

let log = log4js.getLogger('hwschool');

let hwdb = require('../database/hwdb');
let utils = require('../libs/utils');
let baseEnv = require('../runtime');

/* GET users listing. */
router.all('/', function(req, res, next) {
    let action = req.query.ac;
    let ids = req.query.ids;
    let body = req.body;

    let schoolId = body['id'];
    if(schoolId <= 0) {
        log.error("schoolId should bigger than 0 in requests. <" + schoolId +  ">");
        res.json({'status': 500, 'msg': 'schoolId should bigger than 0 in requests.'});
    }
    let schoolName = body['name'];

    let gameIp = body['gameIp'];

    if(utils.isEmpty(gameIp)) {
        gameIp='';
    }

    if(utils.isEmpty(schoolName)) {
        schoolName = '';
    }
    else {
        schoolName = schoolName.trim();
    }

    let startTime = body['start'];
    let expiredTime = body['expired'];
    let status = body['status'];

    if(utils.isEmpty(action)) {
        log.error("empty action in requests.");
        res.json({'status': 500, 'msg': 'empty action in requests.'});
    }
    else if( action === 'insert') {

        hwdb.getSchoolInfoById(schoolId)
            .then((rows)=>{
                if(rows.length > 0) {
                    log.error(schoolId + " already has one in database");
                    res.json({'status':500, 'msg':'already has one in database'});
                }
                else {

                    let schoolInfo = {};
                    schoolInfo['schoolId'] = schoolId;
                    schoolInfo['schoolName'] = schoolName;
                    schoolInfo['schoolIps'] = gameIp;
                    schoolInfo['timeStart'] = startTime;
                    schoolInfo['timeExpired'] = expiredTime;
                    schoolInfo['status'] = status;
                    schoolInfo['serverName'] = "";
                    hwdb.addSchoolInfo(schoolInfo)
                        .then((rows)=>{
                            baseEnv.schoolInfos[''+schoolInfo['schoolId']] = schoolInfo['serverName'];
                            res.json({'status':200, 'msg':'success'});
                        })
                        .catch((err)=>{
                            log.error(err);
                            res.json({'status':500, 'msg':err});
                        })
                }
            })
            .catch((err)=>{
                log.error(err);
                res.json({'status':500, 'msg':err});
            })
    }
    else if(action === 'update') {

        hwdb.getSchoolInfoById(schoolId)
            .then((rows)=>{
                if(rows.length > 0) {

                    let schoolInfo = rows[0];
                    schoolInfo['schoolName'] = schoolName;
                    schoolInfo['schoolIps'] = gameIp;
                    schoolInfo['timeStart'] = startTime;
                    schoolInfo['timeExpired'] = expiredTime;
                    schoolInfo['status'] = status;
                    hwdb.updateSchoolInfo(schoolInfo)
                        .then((rows)=>{
                            baseEnv.schoolInfos[''+schoolInfo['schoolId']] = schoolInfo['serverName'];
                            res.json({'status':200, 'msg':'success'});
                        })
                        .catch((err)=>{
                            log.error(err);
                            res.json({'status':500, 'msg':err});
                        })
                }
                else {
                    log.error('no such school:' + schoolName);
                    res.json({'status':500, 'msg':'no such school:' + schoolName});
                }
            })
            .catch((err)=>{
                log.error(err);
                res.json({'status':500, 'msg':err});
            })

    }
    else if(action === 'delete') {
        if(utils.isEmpty(ids)) {
            res.json({'status':500, 'msg':'query parameter should not be empty.'});
        }
        hwdb.deleteSchoolByIds(ids)
            .then((rows)=>{
                let idArray = ids.split(',');
                for(let i = 0; i < idArray.length; i++) {
                    if(baseEnv.schoolInfos[''+ idArray[i]]) {
                        baseEnv.schoolInfos[''+ idArray[i]] = "";
                    }
                }
                res.json({'status':200, 'msg':'success'});

            })
            .catch((err)=>{
                log.error(err);
                res.json({'status':500, 'msg':err});
            })
    }
    else {
        log.error(err);
        res.json({'status': 500, 'msg': 'invalid action in requests.' + action});
    }
});

router.post('/assignServer', function(req, res, next) {
    let body = req.body;

    let schoolId = body['id'];

    let serverName = body['serverName'];

    if(utils.isEmpty(serverName)) {
        serverName='';
    }

    hwdb.getSchoolInfoById(schoolId)
        .then((rows)=>{
            if(rows.length > 0) {

                let schoolInfo = rows[0];
                schoolInfo['serverName'] = serverName;
                hwdb.updateSchoolInfo(schoolInfo)
                    .then((rows)=>{
                        baseEnv.schoolInfos[''+schoolInfo['schoolId']] = serverName;
                        res.json({'status':200, 'msg':'success'});
                    })
                    .catch((err)=>{
                        log.error(err);
                        res.json({'status':500, 'msg':err});
                    })
            }
            else {
                log.error('no such schoolId:' + schoolId);
                res.json({'status':500, 'msg':'no such schoolId:' + schoolId});
            }
        })
        .catch((err)=>{
            log.error("assignServer Error:" + err);
            res.json({'status':500, 'msg':err});
        });
});

module.exports = router;
