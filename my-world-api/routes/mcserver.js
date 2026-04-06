let express = require('express');
let router = express.Router();
let log4js = require('log4js');
let fs = require('fs');

let log = log4js.getLogger('hwserver');

let hwdb = require('../database/hwdb')

let baseEnv = require('../runtime');

router.post('/save', function(req, res, next) {
    let body = req.body;
    let servername = body['servername'];
    let localpath = body['localpath'];
    let ispriv = body['ispriv'];

    if(!localpath|| !servername) {
        body['error'] = 'miss attributes';
        log.error(JSON.stringify(body));
        res.json(JSON.stringify(body));
        return ;
    }

    let isDirExist = true;

    if(!fs.existsSync(localpath)) {
        isDirExist = false;
    }
    else {
        let stat = fs.lstatSync(localpath);
        if(!stat.isDirectory()) {
            isDirExist = false;
        }
    }

    if(!isDirExist) {
        log.error(localpath + 'not available');
        res.json({'status':500, 'msg': localpath + 'not available'});
        return ;
    }

    hwdb.getServerInfoByName(servername)
        .then((rows)=>{
            if(rows.length > 0) {
                let server = rows[0];
                server['localpath'] = localpath;
                server['ispriv'] = ispriv;
                hwdb.updateServerInfo(servername, localpath, ispriv)
                    .then((rows)=>{
                        //should remove old links.
                        baseEnv.symLinkServer(localpath);
                        res.json({'status':200, 'msg':'success'});
                    })
                    .catch((err) =>{
                        log.error(err);
                        res.json({'status':500, 'msg':err});
                    })

            }
            else {
                let server = {};
                server['servername'] = servername;
                server['localpath'] = localpath;
                server['ispriv'] = ispriv;
                hwdb.addServerInfo(server)
                    .then((rows)=>{
                        baseEnv.symLinkServer(localpath);
                        res.json({'status':200, 'msg':'success'});
                    })
                    .catch((err) => {
                        log.error(err);
                        res.json({'status':500, 'msg':err});
                    })
            }
        })
        .catch((err) =>{
            log.error(err);
            res.json({'status':500, 'msg':err});
        });

});

router.post('/delete', function(req, res, next) {
    let body = req.body;
    var servername = body['servername'];
    if(!servername) {
        body['error'] = 'miss attributes.';
        log.error(JSON.stringify(body));
        res.json(body);
        return ;
    }
    hwdb.deleteServerByName(servername)
        .then((rows)=>{
            res.json({'status': 200, 'msg': 'success'});
        })
        .catch((err)=>{
            log.error(err);
            res.json({'status':500, 'msg': err});
        });
});

router.post('/state', function(req, res, next) {

    let body = req.body;
    let onlines = body['servers'];

    let err = new Error();
    err.status = 200;

    if(!onlines) {
        body['error'] = 'server not available.';
        log.error(JSON.stringify(body));
        res.json(body);
        return ;
    }

    for(let i in onlines) {
        let serverName = onlines[i]['servername'];
        let userName = onlines[i]['username'];

    }
    res.json({'status':200, 'msg': 'success'});
});

/* GET users listing. */
router.all('/', function(req, res, next) {
    res.send('mcserver respond with a resource');
});

module.exports = router;
