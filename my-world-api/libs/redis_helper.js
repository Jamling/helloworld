'use strict';

let log4js = require('log4js');

let log = log4js.getLogger('hwcode');

let Redis = require('redis');

let redis_config = require('../config/redis_conf');

let redis_client = Redis.createClient(redis_config.redis_config);

redis_client.on("error", function (err) {
  console.log("Error " + err);
});

redis_client.on('connect', function() {
  console.log('Redis client connected');
});

let HWCRAFT_UUID_BIND_MAP = 'hwcraftBindMap';

let HW_CODERANK_PREFIX = 'hwcraft_coderank:';
let HW_CODES_PREFIX = 'hwcraft_codebase:';
let HW_CODES_UPDATE_PUBLISH = 'hwcraft_codebase_update.*';
let HW_CODERANK_MAXLEN = 20;

class RedisHelper {

  bindMojangUUID(uuid, username, callback) {
    redis_client.hset(HWCRAFT_UUID_BIND_MAP, uuid, username, (err, replies)=>{
        if(err) {
          callback.onError(err)
        }
        else {
          callback.onSuccess('success');
        }
    });
  }

  saveCraftCode(codeinfo, callback) {
    redis_client.hset(HW_CODES_PREFIX + codeinfo['codeid'],
      'codeid', codeinfo['codeid'], 
      'username', codeinfo['username'], 
      'codename', codeinfo['codename'],
      'codetitle', codeinfo['codetitle'],
      'code', codeinfo['code'],
      (err, replies) => {
        if(err) {
          log.error('hset: <' + HW_CODES_PREFIX + codeinfo['codeid'] + '> with error:' + err);
          callback.onError('failed to insert redis with code:' + codeinfo['codeid']);
        }
        else {
          redis_client.zadd(HW_CODERANK_PREFIX + codeinfo['username'], new Date().getTime(), codeinfo['codeid'],(err, replies)=>{
            if(err) {
              log.error('zadd：<' + HW_CODERANK_PREFIX + codeinfo['username'] +' with id '+ codeinfo['codeid'] +  '> with error:' + err)
              callback.onError('failed to zadd redis with code:' + codeinfo['codeid']);
              return ;
            }
            redis_client.zcard(HW_CODERANK_PREFIX + codeinfo['username'], (err, replies)=>{
              //log.info(err + '\t' + replies);
              if(err) {
                log.error('[ignored]failed to read zcard with : <' + HW_CODERANK_PREFIX + codeinfo['username'] + '> with error:' + err)
              }
              if(replies > HW_CODERANK_MAXLEN) {
                redis_client.zrange(HW_CODERANK_PREFIX + codeinfo['username'], 0, replies - HW_CODERANK_MAXLEN, (err, replies)=>{
                  //log.info(err + '\t isArray:' + Array.isArray(replies) + '\treplies:' + replies);
                  if(replies && replies.length > 0) {
                    //log.info('need to remove sth.')
                    for (let codeId of replies) {
                      redis_client.zrem(HW_CODERANK_PREFIX + codeinfo['username'], codeId, (err, replies)=>{
                        if(err) {
                          log.error('[ignored] failed to zrem <' + HW_CODERANK_PREFIX + codeinfo['username'] + '>' + '\t with id <' + codeId + '>');
                        }
                        redis_client.exists(HW_CODES_PREFIX + codeId, (err, replies)=>{
                          //log.info('exist:' +err + '\treplies:'+ replies);
                          if(replies) {
                            redis_client.del(HW_CODES_PREFIX + codeId, (err, replies)=>{
                              if(err) {
                                log.error('need to delete: <' + HW_CODES_PREFIX + codeId + '>')
                              }
                            });
                          }
                          }
                        )
                        }
                      );
                    }
                  }
                  callback.onSuccess('success');
                })
              }
              else{
                log.info('no more than maxsize:' + HW_CODERANK_MAXLEN + ' with: <' + HW_CODERANK_PREFIX + codeinfo['username'] +'>');
                callback.onSuccess('success');
              }
            });
            let codeEntity = {};
            codeEntity['codeId'] = codeinfo['codeid'];
            codeEntity['userName'] = codeinfo['username'];
            codeEntity['codeTitle'] = codeinfo['codetitle'];
            codeEntity['codeName'] = codeinfo['codename'];
            codeEntity['code'] = codeinfo['code'];
            codeEntity['status'] = 'ADD';
            redis_client.publish(HW_CODES_UPDATE_PUBLISH, JSON.stringify(codeEntity));
          });
        }
      }
    )
    
  }

  removeCraftCode(codeinfo) {
    let codeId = codeinfo['codeid'] ;
    redis_client.zrem(HW_CODERANK_PREFIX + codeinfo['username'], codeId, (err, replies)=>{
      if(err) {
        log.error('failed to zrem <' + HW_CODERANK_PREFIX + codeinfo['username'] + '>' + '\t with id <' + codeId + '>');
      }
      redis_client.exists(HW_CODES_PREFIX + codeId, (err, replies)=>{
        log.info('exist:' +err + '\treplies:'+ replies);
        if(replies) {
          redis_client.del(HW_CODES_PREFIX + codeId, (err, replies)=>{
            if(err) {
              log.error('need to delete: <' + HW_CODES_PREFIX + codeId + '>')
            }
          });
        }
        let codeEntity = {};
        codeEntity['codeId'] = codeinfo['codeid'];
        codeEntity['userName'] = codeinfo['username'];
        codeEntity['codeTitle'] = '';
        codeEntity['codeName'] = codeinfo['codename'];
        codeEntity['code'] = '';
        codeEntity['status'] = 'DEL';
        redis_client.publish(HW_CODES_UPDATE_PUBLISH, JSON.stringify(codeEntity));
        }
      )
      }
    );
  }
}

let redisHelper = new RedisHelper();

exports.RedisHelper = redisHelper;
