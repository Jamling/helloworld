var fs = require('fs');
var path = require('path');

var mysql      = require('mysql');
var log4js = require('log4js');

var log = log4js.getLogger('sql');

var db_config = require('../config/db_config').db_config;
console.info(db_config);

var pool  = mysql.createPool({
    connectionLimit : db_config['connLimit'],
    host            : db_config['host'],
    port            : db_config['port'],
    user            : db_config['user'],
    password        : db_config['password'],
    database        : db_config['database']
});

function getMysqlConnection() {
    return new Promise(function(resolve, reject) {
        pool.getConnection(function (err, conn) {
            if(err) {
                return reject(err);
            }
            resolve(conn);
        });
    });
}

//log.info('content:' + config);

function addSchoolInfo(schoolInfo) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{
                var query_str =
                    "INSERT INTO schools " +
                    "SET " +
                    "schoolId = ? ," +
                    "schoolName = ? ," +
                    "schoolIps = ? ," +
                    "timeStart = ? ," +
                    "timeExpired = ? , " +
                    "status = ? "
                ;
                var query_var = [schoolInfo.schoolId, schoolInfo.schoolName, schoolInfo.schoolIps, schoolInfo.timeStart, schoolInfo.timeExpired, schoolInfo.status];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function updateSchoolInfo(schoolInfo) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{
                var query_str =
                    "UPDATE schools " +
                    "SET " +
                    "schoolName = ? ," +
                    "schoolIps = ? ," +
                    "timeStart = ?," +
                    "timeExpired = ? ," +
                    "status = ? ," +
                    "serverName = ?" +
                    "WHERE " +
                    "schoolId = ?"
                ;
                var query_var = [schoolInfo.schoolName, schoolInfo.schoolIps, schoolInfo.timeStart, schoolInfo.timeExpired, schoolInfo.status, schoolInfo.serverName, schoolInfo.schoolId];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });

            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function deleteSchoolById(schoolId) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{

                var query_str =
                    "DELETE FROM schools " +
                    "WHERE " +
                    "schoolId = ? "
                ;
                var query_var = [schoolId];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function deleteSchoolByIds(ids) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{

                var query_str =
                    "DELETE FROM schools " +
                    "WHERE " +
                    "schoolId IN ( " + ids + " )"
                ;

                //var query_var = [ids];
                var query_var = [];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function getSchoolInfoById(schoolId) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{

                var query_str =
                    "SELECT * FROM schools " +
                    "WHERE " +
                    "schoolId = ? "
                ;
                var query_var = [schoolId];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function getAllSchools() {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn)=>{
                var query_str =
                    "SELECT * FROM schools "
                ;
                var query_var = [];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            })
            .catch((err) => {
                log.error("err:" + err);
            });
    });
}

function addUserInfo(userInfo) {
    return new Promise(
        function(resolve, reject) {

            getMysqlConnection()
                .then((conn) => {
                    let query_str =
                        "INSERT INTO authme " +
                        "SET username = ?, " +
                        "realname = ?, " +
                        "password = ?, " +
                        "ip = ?, " +
                        "memberorder = ?, " +
                        "classroom = ?, " +
                        "deadline = ?, " +
                        "usertype = ?, " +
                        "buytime = ?, " +
                        "isadmin = ?, " +
                        "servername = ?, " +
                        "schoolid= ?"
                    ;
                    let query_var = [
                        userInfo.username,
                        userInfo.username,
                        userInfo.password,
                        userInfo.ip,
                        userInfo.memberorder,
                        userInfo.classroom,
                        userInfo.deadline,
                        userInfo.usertype,
                        userInfo.buytime,
                        userInfo.isadmin,
                        userInfo.servername,
                        userInfo.schoolid
                    ];


                    conn.query(query_str, query_var, function (err, rows, fields ) {
                        conn.release();
                        if (err) {
                            return reject(err);
                        }
                        resolve(rows);
                    });
                }).catch(reject);
        }
    );
}

function getAllUsers() {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT username " +
                    "FROM authme"
                ;
                var query_var = [];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
};

function getUserInfoByName(name) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT * " +
                    "FROM authme "  +
                    "WHERE username = ? "
                ;

                var query_var = [name];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
};

/*
function updateSchoolUser(memberorder, classroom, username) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "UPDATE authme " +
                    "SET memberorder = ?," +
                    "classroom = ?"  +
                    "WHERE (username = ?) "
                ;

                var query_var = [memberorder, classroom, username];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}
*/

function updateUserInfo(userInfo) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                let query_str =
                    "UPDATE authme " +
                    "SET " +
                    "password = ?, " +
                    "memberorder = ?," +
                    "classroom = ?, " +
                    "deadline = ?, "  +
                    "schoolid = ?, " +
                    "usertype = ?, " +
                    "buytime = ? ," +
                    "isadmin = ? ," +
                    "servername = ? " +
                    "WHERE username = ? "
                ;

                let query_var = [userInfo.password, userInfo.memberorder,  userInfo.classroom, userInfo.deadline,userInfo.schoolid,userInfo.usertype,userInfo.buytime,userInfo.isadmin,userInfo.servername, userInfo.username];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();
                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function setUserPassword(username, password) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "UPDATE authme " +
                    "SET password = ? " +
                    "WHERE username = ? "
                ;

                var query_var = [password, username];
                conn.query(query_str, query_var, function (err, rows, fields ) {

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteUserInfo(username) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM authme " +
                    "WHERE username = ? "
                ;

                var query_var = [username];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getAllCodes() {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT *  FROM codebase"
                ;

                var query_var = [];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function updateCodeInfo(codeInfo) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                let query_str =
                    "UPDATE codebase SET " +
                    "username = ?, " +
                    "codename = ? , " +
                    "codetitle = ?, " +
                    "code = ? " +
                    "WHERE codeid = ?"
                ;

                let query_var = [codeInfo.username, codeInfo.codename, codeInfo.codetitle, codeInfo.code, codeInfo.codeid];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function addCodeInfo(codeInfo) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                let query_str =
                    "INSERT INTO codebase SET " +
                    "codeid = ?,  " +
                    "username = ?, " +
                    "codename = ? , " +
                    "codetitle = ?, " +
                    "code = ? "
                ;

                let query_var = [codeInfo.codeid, codeInfo.username, codeInfo.codename, codeInfo.codetitle, codeInfo.code];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getCodeByCid(cid) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                let query_str =
                    "SELECT * FROM codebase " +
                    "WHERE codeid = ?"
                ;

                let query_var = [cid];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function renameCodeByCid(newtitle, newname, cid, username) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "UPDATE codebase SET codetitle = ?, codename = ?,  WHERE codeid = ? and username = ?"
                ;

                var query_var = [newtitle, newname, cid, username];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteCodeByIdAndName(cid, username) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM codebase WHERE codeid = ? and username = ?"
                ;

                var query_var = [cid, username];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteCodeById(cid) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM codebase WHERE codeid = ?"
                ;

                var query_var = [cid];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteCodeByUsername(username) {
    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM codebase WHERE username = ?"
                ;

                var query_var = [username];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getAllServers() {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT * FROM spigotserver"
                ;
                var query_var = [];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getAllServers() {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT * FROM spigotserver"
                ;
                var query_var = [];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getServerInfoByName(serverName) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT * FROM spigotserver WHERE " +
                    "servername = ?"
                ;
                var query_var = [serverName];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function addServerInfo(serverInfo) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "INSERT INTO spigotserver SET " +
                    "servername = ? , " +
                    "localpath = ?, " +
                    "isprivate = ? "
                ;

                var query_var = [serverInfo.servername, serverInfo.localpath, serverInfo.ispriv];


                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function updateServerInfo(serverInfo) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "UPDATE spigotserver SET " +
                    "localpath = ?, " +
                    "isprivate = ? " +
                    "WHERE " +
                    "servername = ?"
                ;

                var query_var = [serverInfo.localpath, serverInfo.ispriv, serverInfo.servername ];


                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteServerByName(name) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM spigotserver WHERE " +
                    "servername = ? "
                ;

                var query_var = [name];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function deleteServerByPath(path) {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "DELETE FROM spigotserver WHERE " +
                    "localpath = ?, "
                ;

                var query_var = [localpath];
                conn.query(query_str, query_var, function (err, rows, fields ) {
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}

function getSeedId() {

    return new Promise(function (resolve, reject) {
        getMysqlConnection()
            .then((conn) => {
                var query_str =
                    "SELECT seed FROM `seed` WHERE `id` = '1'"
                ;
                var query_var = [];

                conn.query(query_str, query_var, function (err, rows, fields ) {
                    query_str =
                        "UPDATE `seed` SET `seed`=`seed` + 1 WHERE (`id`='1') "
                    ;
                    conn.query(query_str, query_var, function (err, rows, fields ) {
                        if (err) {
                            return reject(err);
                        }
                    });
                    conn.release();

                    if (err) {
                        return reject(err);
                    }
                    resolve(rows);
                });
            }).catch(reject);
    });
}


module.exports = {
    addSchoolInfo: addSchoolInfo,
    updateSchoolInfo:updateSchoolInfo,
    deleteSchoolById: deleteSchoolById,
    deleteSchoolByIds: deleteSchoolByIds,
    getSchoolInfoById: getSchoolInfoById,
    getAllSchools : getAllSchools,

    addUserInfo: addUserInfo,
    getAllUsers: getAllUsers,
    getUserInfoByName : getUserInfoByName,
    //updateSchoolUser : updateSchoolUser,
    updateUserInfo: updateUserInfo,
    setUserPassword: setUserPassword,
    deleteUserInfo: deleteUserInfo,

    getAllCodes: getAllCodes,
    addCodeInfo: addCodeInfo,
    updateCodeInfo: updateCodeInfo,
    getCodeByCid: getCodeByCid,
    renameCodeByCid: renameCodeByCid,
    deleteCodeById: deleteCodeById,
    deleteCodeByIdAndName: deleteCodeByIdAndName,
    deleteCodeByUsername: deleteCodeByUsername,

    getAllServers: getAllServers,

    getServerInfoByName:getServerInfoByName,
    addServerInfo: addServerInfo,
    updateServerInfo:updateServerInfo,
    deleteServerByPath: deleteServerByPath,
    deleteServerByName: deleteServerByName,
    getSeedId: getSeedId
};
