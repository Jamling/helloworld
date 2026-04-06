'use strict';

var hw_server = org.bukkit.Bukkit.getServer();
//java class define
exports.hw_location = org.bukkit.Location;
exports.hw_server = hw_server;
exports.hw_treetype = org.bukkit.TreeType;
exports.hw_util = org.bukkit.util;
//区分大小写
exports.hw_Player=org.bukkit.entity.Player;
exports.hw_gameMode = org.bukkit.GameMode;
exports.hw_achievement = org.bukkit.Achievement;
exports.hw_potion = org.bukkit.potion;
exports.hw_entity = org.bukkit.entity;
exports.hw_world = org.bukkit.Bukkit.getServer().getWorlds().get(0);
exports.hw_npcs = require('Npcs');
var TitleAPI = require('TitleAPI');
exports.hw_title = TitleAPI;
exports.hw_event = org.bukkit.event;
exports.hw_color=  org.bukkit.Color;
exports.hw_inventory_pg = org.bukkit.inventory;
exports.hw_enchantments = org.bukkit.enchantments;
exports.hw_material = org.bukkit.Material;
exports.hw_achievement = org.bukkit.Achievement;
exports.hw_arrays = java.util.Arrays;

exports.hw_FireworkEffect = org.bukkit.FireworkEffect;
exports.hw_Note = org.bukkit.Note;
exports.hw_block = org.bukkit.block;
exports.hw_Difficulty=org.bukkit.Difficulty;
exports.hw_WorldType=org.bukkit.WorldType;
exports.hw_WorldCreator=org.bukkit.WorldCreator;
exports.hw_WorldEnvironment = org.bukkit.World.Environment;
exports.hw_Bukkit=org.bukkit.Bukkit;
exports.hw_statistic=org.bukkit.Statistic;
exports.hw_BanList = org.bukkit.BanList;
exports.hw_util_EulerAngle = org.bukkit.util.EulerAngle;
exports.hw_command = org.bukkit.command;


exports.hw_sound = org.bukkit.Sound;

var bkBukkit = org.bukkit.Bukkit,
    scoreboardConfig = {
        interactions: {
            SIDEBAR: ''
        }
    };
var _scoreboard = require('minigames/scoreboard_hw')(scoreboardConfig);

function clearAllIntervalsAndEvents() {
    var players = onlinePlayers();
    for (var i = 0; i < players.length; i++) {
        //console.info("try to clearIntervalAndEvents for :" + players[i].name);
        clearIntervalsAndEvents(players[i].name);
    }
}

function clearIntervalsAndEvents(name) {
    console.info("try to clearIntervalAndEvents for :" + name);
    clearEvents(name);
    clearIntervals(name);
    clearTimeouttasks(name);
}

function clearEvents(name) {
    //console.log("michael start clearEvents:" + name);

    if (global.playerevents[name]) {
        //console.log("michael hit cache, start clearEvents:" + name);

        if (global.playerevents[name].length > 0) {
            for (var i = 0; i < global.playerevents[name].length; i++) {
                global.playerevents[name][i]()
                console.log("michael hit cache, finishing clearEvents, size:" + global.playerevents[name].length);
            }
            global.playerevents[name] = []
        }
    }
}

function clearIntervals(name) {
    if (global.intervals[name]) {
        if (global.intervals[name].length > 0) {
            for (var i = 0; i < global.intervals[name].length; i++) {
                console.log("michael hit cache, finishing clearIntervals, size:" + global.intervals[name].length);

                clearInterval(global.intervals[name][i])
            }
            global.intervals[name] = []
        }
    }
}
function clearTimeouttasks(name) {
    if (global.timeouttasks[name]) {
        if (global.timeouttasks[name].length > 0) {
            for (var i = 0; i < global.timeouttasks[name].length; i++) {
                console.log("michael hit cache, finishing clearTimeouttasks, size:" + global.timeouttasks[name].length);

                clearTimeout(global.timeouttasks[name][i])
            }
            global.timeouttasks[name] = []
        }
    }
}

var broadcast = function (msg) {
    var players = server.onlinePlayers;
    var player;
    var i;
    for (i = 0; i < players.length; i++) {
        player = players[i];
        player.sendMessage(msg);
    }
}

var player = function (name) {
    if (bkBukkit.getServer().getOnlinePlayers() instanceof java.util.Collection) {
        for (var i = 0; i < bkBukkit.getServer().getOnlinePlayers().size(); i++) {
            if (bkBukkit.getServer().getOnlinePlayers().get(i).name == name)
                return bkBukkit.getServer().getOnlinePlayers().get(i);
        }
    } else {
        for (var i = 0; i < bkBukkit.getServer().getOnlinePlayers().length; i++) {
            if (bkBukkit.getServer().getOnlinePlayers()[i].name == name)
                return bkBukkit.getServer().getOnlinePlayers()[i];
        }
    }
}

var onlinePlayers = function () {
    if (bkBukkit.getServer().getOnlinePlayers() instanceof java.util.Collection) {
        return bkBukkit.getServer().getOnlinePlayers().toArray();
    } else {
        return bkBukkit.getServer().getOnlinePlayers();
    }
    /*
    var players;
    if (bkBukkit.getServer().getOnlinePlayers() instanceof java.util.Collection) {
        players = bkBukkit.getServer().getOnlinePlayers().toArray();

    } else {
        players = bkBukkit.getServer().getOnlinePlayers();
    }
    return javaArray2jsArray(players);
    */
}

var interval = function (player, ref, time) {
    if (player && global.intervals) {
        if (!global.intervals[player.name]) {
            global.intervals[player.name] = [];
        }
        
        global.playertimecrlmap[player.name] = new Date().getTime();
        
        var funHandler = function () {
            try {
                var env = {
                    hwTimeStart: new Date().getTime()
                };
                ref.call(env);
            }catch(e) {
                console.warn("js_interval exception:" + e.message);
            }
        };

        if(true) {
            if (time < 100) {
                player.sendMessage("事件间隔过短，请使用100毫秒以上时间作为间隔。");
                return;
            }
        }

        if(true) {
          //only keep one interval for special player.
          // aim at students from classroom.
          clearIntervals(player.name);
        }

        var intervalId = setInterval(funHandler, time);
        global.intervals[player.name].push(intervalId);

        if (true) {
            // how to limit total time?
            if (global.intervalId == 0){
                var playertimecrlmap = global.playertimecrlmap;

                var timeHandler = function () {
                    try {
                        if (playertimecrlmap) {
                            for(var key in playertimecrlmap){
                                var value = playertimecrlmap[key];
                                var now = new Date().getTime();
                                var defaultTime = 2 * 60 * 1000;;
                                // console.warn("playertimecrlmap: " + playertimecrlmap.toString() + "   global.intervalId: " + global.intervalId.toString());
                                if (now - value >= defaultTime) {
                                    clearIntervals(key);
                                    player.sendMessage("定时任务已经取消，由于上限2分钟已到。");
                                    delete global.playertimecrlmap[player.name];
                                }
                            }
                        } else {
                            clearInterval(global.intervalId);
                            global.intervalId = 0;
                        }
                    }catch(e) {
                        console.warn("js_interval exception:" + e.message);
                    }
                };

                global.intervalId = setInterval(timeHandler,5 * 1000);
            }

        }

        return intervalId;
    }
}



var timeout = function (player, ref, time) {
    player.get
    if (player && global.timeouttasks) {
        if (!global.timeouttasks[player.name]) {
            global.timeouttasks[player.name] = [];
        }

        var funHandler = function () {

            try {
                var env = {
                    hwTimeStart: new Date().getTime()
                };
                ref.call(env);
            }catch(e) {
                console.warn("js_timeout exception:" + e.message);
            }
        };
        if(time > 10 * 60 * 1000) {
            time = 10 * 60 * 1000;
            player.sendMessage("延时任务上限10分钟已到，超限后按照10分钟延时。");
        }
        var intervalId = setTimeout(funHandler, time);

        global.timeouttasks[player.name].push(intervalId);
        return intervalId;
    }

}

var pluginCreateCommand = function (name, dosome) {
    var cmd = new hw_command.Command(name)
    {
        execute: function (sender, commandLabel, args) {

            dosome(sender, commandLabel, args);

        }
    }
    ;
    return cmd;
}
var pluginCreateCommand = function (name, dosome) {
    var cmd = new pvpin_command.Command(name)
    {
        execute: function (sender, commandLabel, args) {
            dosome(sender, commandLabel, args);
        }
    }
    ;
    return cmd;
}

var pluginCreateCommandTabComplete = function (name, dosome, tabCompletelist) {
    var cmd = new hw_command.Command(name)
    {
        execute: function (sender, commandLabel, args) {

            dosome(sender, commandLabel, args);

        },


        tabComplete: function (sender, alias, args) {

            if (tabCompletelist instanceof Array) {

                return tabCompletelist;

            }
            else {
                sender.sendMessage('error');
            }

        }
    }
    ;

    return cmd;
}



var pluginCreateCommandTabCompletes = function (name, dosome, tadosome) {
    var cmd = new hw_command.Command(name)
    {
        execute: function (sender, commandLabel, args) {

            dosome(sender, commandLabel, args);

        },


        tabComplete: function (sender, alias, args) {


            return tadosome(sender, alias, args);

        }
    };


    return cmd;
}


var javaMap2jsMap = function (javaMap) {
    var jsMap = {};
    var i_list = javaMap.keySet().toArray();
    for (var i_index in i_list) {
        var i = i_list[i_index];
        jsMap[i] = javaMap.get(i);
    }
    return jsMap;
}

var javaArray2jsArray = function (javaArray) {
    var jsArray = new Array();

    for (var i_index in javaArray) {
        jsArray.push(javaArray[i_index]);
    }
    return jsArray;
}




exports.hw_http = require('http/request');
exports.Spirit = require('drone');
exports.EntityType = require('entities');
exports.hw_signs = require('signs');
exports.hw_spawn = require('spawn');
exports.hw_utils = require('utils');
exports.hw_fireworks = require('fireworks');
exports.hw_setblock = require('playersetblock');
exports.hw_inventory = require('inventory');
exports.hw_items = require('items');

exports.hw_javaMap2jsMap = javaMap2jsMap;
exports.array2jsArray = javaArray2jsArray;
exports.Array2jsArray = javaArray2jsArray;
exports.javaArray2jsArray = javaArray2jsArray;
exports.hw_Map2jsMap = javaMap2jsMap;
exports.hw_broadcast = broadcast;
exports.hw_player_func = player;
exports.hw_interval = interval;
exports.hw_timeout = timeout;
exports.hw_onlinePlayers = onlinePlayers;
exports.hw_clearIntervalsAndEvents = clearIntervalsAndEvents;
exports.hw_clearIntervals = clearIntervals;
exports.hw_clearTimeouttasks = clearTimeouttasks;
exports.hw_clearEvents = clearEvents;
exports.hw_clearAllIntervalsAndEvents = clearAllIntervalsAndEvents;

exports.hw_scoreboard_ = _scoreboard;
exports.hw_scoreboard = org.bukkit.scoreboard;

exports.hw_me = hw_server.getConsoleSender();
exports.pluginCreateCommand = pluginCreateCommand;
exports.pluginCreateCommandTabComplete = pluginCreateCommandTabComplete;
exports.pluginCreateCommandTabCompletes = pluginCreateCommandTabCompletes;

var _startGame = function () {
    global.playerevents = {}
    global.intervals = {}
    global.timeouttasks = {}
    global.playertimecrlmap = {}
    global.intervalId = 0;

};

/*
 start the game automatically when this module is loaded.
 */
_startGame();

