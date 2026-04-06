'use strict';

const axios = require('axios');
const utils = require('./utils');
const instance = axios.create({
  timeout: 10000,
});

class MojangAPI {

  getUUIDOfUserName(userName, callback) {
    if (utils.isEmpty(userName)) {
      callback.onError(`please provide valid uuid: ${userName}`);
      return;
    }
    userName = encodeURIComponent(userName);
    const timestamp = new Date().getTime();
    let url = `https://api.mojang.com/users/profiles/minecraft/${userName}?at=${timestamp}`;
    console.log(url);
    instance.get(url)
      .then(function (response) {
        if (response.status === 204) {
          callback.onError('no such user. Please check profile name again.');
        }
        else {
          callback.onSuccess(response.data);
        }
      })
      .catch(function (error) {
        callback.onError(error);
      })
  }

  getProfileByUUID(uuid, callback) {
    if (utils.isEmpty(uuid)) {
      callback.onError(`please provide valid uuid: ${uuid}`);
      return;
    }
    uuid = encodeURIComponent(uuid);
    const timestamp = new Date().getTime();
    let url = `https://sessionserver.mojang.com/session/minecraft/profile/${uuid}`;
    console.log(url);
    instance.get(url)
      .then(function (response) {
        if (response.status === 204) {
          callback.onError('no such user. Please check profile name again.');
        }
        else {
          callback.onSuccess(response.data);
        }
      })
      .catch(function (error) {
        callback.onError(error);
      })
  }

  authWithPassword(username, password, callback) {
    if (utils.isEmpty(username)) {
      callback.onError(`please provide valid uuid: ${username}`);
      return;
    }
    if (utils.isEmpty(password)) {
      callback.onError(`please provide valid uuid: ${password}`);
      return;
    }
    let url = `https://authserver.mojang.com/authenticate`;
    instance.post(url, {
      agent: {
        name: "Minecraft",
        version: 1
      },
      username: `${username}`,
      password: `${password}`,
      clientToken: '',
      requestUser: false

    })
      .then((response) => {
        callback.onSuccess(response.data);
      })
      .catch((error) => {
        callback.onError(error);
      })
  }
};

module.exports.MojangAPI = MojangAPI;