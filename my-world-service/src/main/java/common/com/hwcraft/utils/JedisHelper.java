package com.hwcraft.utils;

import com.google.gson.Gson;
import com.google.gson.JsonParser;
import com.google.gson.JsonSyntaxException;
import com.hwcraft.entity.HWCodeInfo;
import org.bukkit.configuration.file.FileConfiguration;
import org.bukkit.entity.Player;
import org.scriptcraftjs.bukkit.RequestUtil;
import org.scriptcraftjs.bukkit.ScriptCraftPlugin;
import redis.clients.jedis.Jedis;
import redis.clients.jedis.JedisPool;
import redis.clients.jedis.JedisPoolConfig;
import redis.clients.jedis.JedisPubSub;

import javax.script.ScriptEngine;
import java.util.HashSet;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicBoolean;

public class JedisHelper {
    private JedisPool mJedisPool;

    private ScriptCraftPlugin mPlugin;

    String mHost = "127.0.0.1";
    int mPort = 6379;
    String mPassword = "!hello@world!WP";
    String servername = "hwserver";
    String masterdomain = "masterdomain";

    HashSet<String> mSubscribePlayers = new HashSet<>();

    ExecutorService mThreadExecutor = Executors.newSingleThreadExecutor();
//    ExecutorService mThreadExecutor = Executors.newFixedThreadPool(2);

    String SUBSCRIBE_CODE_CHANNEL = "hwcraft_codebase_update.*";
    Gson mGson = new Gson();

    AtomicBoolean mIsWorking = new AtomicBoolean(true);

    private SubscribeListener mSubscribeListener = new SubscribeListener();
    public JedisHelper(ScriptCraftPlugin plugin) {
        mPlugin = plugin;
        //String serverName = plugin.getServer().getServerName();
        FileConfiguration config = plugin.getConfig();
        mHost = config.getString("redis.host", "127.0.0.1");
        mPort = config.getInt("redis.port", 6379);
        mPassword = config.getString("redis.password", "!hello@world!WP");
        servername = config.getString("servername", "hwserver");
        masterdomain = config.getString("masterdomain", "masterdomain");

        JedisPoolConfig jedisPoolConfig = new JedisPoolConfig();

        mJedisPool = new JedisPool(jedisPoolConfig, mHost, mPort, 500,  mPassword);

        Jedis jedis = mJedisPool.getResource();
        mIsWorking.set(true);

        Runnable runnable = new Runnable() {
            @Override
            public void run() {

                while (mIsWorking.get()) {

                    try {

                        boolean subscribed = mSubscribeListener.isSubscribed();
                        if (subscribed) {
                            System.out.println("stop subscribed redis................");
                            mSubscribeListener.unsubscribe("hwcraft_codebase_update.*");
                        }

                        try {
                            Thread.sleep(3 * 1000);
                        } catch (InterruptedException e) {
                            e.printStackTrace();
                        }
                        System.out.println("start linking redis................");
                        jedis.subscribe(mSubscribeListener, "hwcraft_codebase_update.*");

                    } catch (Exception e) {
                        e.printStackTrace();
                    } finally {
                        System.out.println("stop linking redis................");

                        jedis.close();

                        try {
                            Thread.sleep(3 * 1000);
                        } catch (InterruptedException e) {
                            e.printStackTrace();
                        }
                    }

                }
            }
        };

        Runnable runnable1 = new Runnable() {
            @Override
            public void run() {

                while (true) {

                    try {
                        System.out.println("stop subscribed redis................");
                        boolean subscribed = mSubscribeListener.isSubscribed();
                        if (subscribed) {
                            mSubscribeListener.unsubscribe("hwcraft_codebase_update.*");
                        }

                        try {
                            Thread.sleep(60 * 5 * 1000);
                        } catch (InterruptedException e) {
                            e.printStackTrace();
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }

                }
            }
        };

        Future<?> submit = mThreadExecutor.submit(runnable);
//        Future<?> submit1 = mThreadExecutor.submit(runnable1);
    }

    public void startSubscribePlayer(String playerName) {
        mSubscribePlayers.add(playerName);
        /*mThreadExecutor.submit(new Runnable() {
            @Override
            public void run() {

                mPlugin.getLogger().info("start linking redis................" + mHost);


                Jedis jedis = mJedisPool.getResource();
                try{
                    jedis.subscribe(mSubscribeListener, SUBSCRIBE_CODE_CHANNEL);

                }catch (Exception e) {
                    e.printStackTrace();
                }finally {
                    mPlugin.getLogger().info("stop linking redis................");

                    jedis.close();

                    try {
                        Thread.sleep(3 * 1000);
                    } catch (InterruptedException e) {
                        e.printStackTrace();
                    }
                }

            }
        });*/
    }

    public void stopSubscribePlayer(String playerName) {
        mSubscribePlayers.remove(playerName);
    }

    public void close() {
        mIsWorking.set(false);
        mSubscribeListener.unsubscribe();
        mJedisPool.close();
        mThreadExecutor.shutdown();
    }


    public JedisPool getmJedisPool() {
        return mJedisPool;
    }

    private class SubscribeListener extends JedisPubSub {

        public void onMessage(String channel, String message) {
            System.out.println(String.format("receive redis published message, channel %s, message %s", channel, message));

            HWCodeInfo codeInfo = null;
            try{
                codeInfo = mGson.fromJson(message, HWCodeInfo.class);
            }catch (JsonSyntaxException e) {
                e.printStackTrace();
                codeInfo = null;
            }

            if(null == codeInfo) {
                System.out.println("illegal codeInfo");
                return;
            }

            try{
                System.out.println("check contains codeinfo" + codeInfo.toString());
                if(mSubscribePlayers.contains(codeInfo.userName)) {
                    if (codeInfo.codeTitle.indexOf("HW4ManageServer") != -1){
                        mPlugin.evalNowJavaScript(codeInfo);
                    } else {
                        System.out.println("start update " + codeInfo.userName + "\twith codeid:" + codeInfo.codeName);

                        mPlugin.evalJavaScript(codeInfo);
                    }

                }

            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        public void onSubscribe(String channel, int subscribedChannels) {
            System.out.println(String.format("subscribe redis channel success, channel %s, subscribedChannels %d",
                    channel, subscribedChannels));
            String url = masterdomain + ":8001/api/index/startServerFlag/1?hostname=" + servername;
            try {
                StringBuffer stringBuffer = RequestUtil.sendGet(url);
                System.out.println(stringBuffer);
            } catch (Exception e) {
                e.printStackTrace();
            }

        }

        public void onUnsubscribe(String channel, int subscribedChannels) {
            System.out.println(String.format("unsubscribe redis channel, channel %s, subscribedChannels %d",
                    channel, subscribedChannels));

        }


    }
}
