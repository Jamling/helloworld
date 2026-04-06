let fs = require('fs');
let path = require('path');
let utils = require('./libs/utils.js')


let log4js = require('log4js');
let log = log4js.getLogger("intEnv");

let CodeDir = path.join(__dirname, 'data', 'code');
let UserDir = path.join(__dirname, 'data', 'users');
let LogDir = path.join(__dirname, 'newlogs');

let mydb = require('./database/hwdb.js');

let UserConfigShell = path.join(__dirname, 'config', 'prepare4user.sh');

let codes = {};

let schoolInfos = {};

function initEnvironment() {
    if(!fs.existsSync(CodeDir)) {
        utils.mkdirsSync(CodeDir);
    }

    let temp_code_reg=/temp_.+_.+/;

    //remove all old .js files without user dirs.
    let dirs = fs.readdirSync(CodeDir);
    for(let index = 0; index < dirs.length; index++) {
        let file = dirs[index];
        let pathDir = path.join(CodeDir, file);
        let stat = fs.lstatSync(pathDir);
        if(stat.isDirectory()) {
            let jss = fs.readdirSync(pathDir);
            for(let i = 0; i < jss.length; i++) {
                //if(!temp_code_reg.test(jss[i])) {
                    let childPath = path.join(pathDir, jss[i]);
                    fs.unlinkSync(childPath);
                //}
            }
        }
        else {
            fs.unlinkSync(path.join(CodeDir, file));
        }
    }

    mydb.getAllCodes().then(function (results) {
        if(results.length > 0) {
            for(let i = 0; i < results.length; i++) {
                let one = {
                    'id': results[i].id,
                    'cid': results[i].codeid,
                    'username': results[i].username,
                    'codename': results[i].codename,
                    'title': results[i].codetitle,
                    'code': results[i].code
                };

                let fileName = encodeURI(one['title']) + '_' + one['codename'] + '.js';
                codes[one['username']+ '_' + one['cid']] = fileName;

                let targetDir = path.join(CodeDir, one['username']);

                if(!fs.existsSync(targetDir)) {
                    fs.mkdirSync(targetDir);
                }

                fs.writeFile(path.join(targetDir, fileName),one['code'], function(error) {
                    if(error) {
                        log.error(error);
                    }
                });

            }
        }
    }).catch((err) => {
        console.error(err);
    });


    if(!fs.existsSync(UserDir)) {
        utils.mkdirsSync(UserDir);
    }

    mydb.getAllUsers().then(function (results) {
        if(results.length > 0) {
            for(var i = 0; i < results.length; i++) {
                var username = results[i].username;
                var targetDir = path.join(UserDir, username);
                if(!fs.existsSync(targetDir)) {
                    fs.mkdirSync(targetDir);
                }
                var worldDir = path.join(targetDir, 'world');
                if(!fs.existsSync(worldDir)) {
                    fs.mkdirSync(worldDir);
                }
                var world_nether = path.join(targetDir, 'world_nether');
                if(!fs.existsSync(world_nether)) {
                    fs.mkdirSync(world_nether);
                }
                var world_end  = path.join(targetDir, 'world_the_end');
                if(!fs.existsSync(world_end)) {
                    fs.mkdirSync(world_end);
                }
            }
        }

    }).catch((err) => {
        console.info(err)
    });

    if(!fs.existsSync(LogDir)) {
        utils.mkdirsSync(LogDir);
    }

    mydb.getAllServers().then(function (results) {
        if(results.length > 0) {
            for(let i = 0; i < results.length; i++) {
                let one = {
                    'id': results[i].id,
                    'servername': results[i].servername,
                    'localpath': results[i].localpath,
                    'isprivate': results[i].isprivate
                };
                //scriptcraft/plugins/blocklycraft
                symLinkServer(one['localpath']);
            }
        }

    }).catch((err) => {
        console.info(err)

    });

    mydb.getAllSchools()
        .then((rows)=>{
            for(let i = 0; i < rows.length; i++) {
                let school = rows[i];

                schoolInfos[''+school['schoolId']] = school['serverName'];
            }
        })
        .catch((err)=> {
           console.info(err);
           log.error(err);
        });

    if(!fs.existsSync(UserConfigShell)) {
        throw new Error("Error: prepare4user.sh not exist");
    }
};


var symLinkServer = function(localpath) {
    var targetDir = path.join(localpath, 'scriptcraft', 'plugins', 'blocklycraft', 'codebase');
    if(!fs.existsSync(targetDir)) {
        fs.symlinkSync(CodeDir, targetDir, 'dir');
    }
}

module.exports = {
    CodeDir: CodeDir,
    UserDir: UserDir,
    LogDir: LogDir,
    initEnv: initEnvironment,
    UserConfigShell: UserConfigShell,
    symLinkServer:symLinkServer,
    codes:codes,
    schoolInfos: schoolInfos,
};
