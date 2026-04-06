package org.scriptcraftjs.bukkit;

import com.hwcraft.bukkit.HWCraftEnhancedBukkit;
import com.hwcraft.enhance.ParticleManager;
import com.hwcraft.entity.HWCodeInfo;
import com.hwcraft.music.*;
import com.hwcraft.extend.*;
import org.bukkit.ChatColor;
import org.bukkit.Instrument;
import org.bukkit.Location;
import org.bukkit.Note;
import org.bukkit.command.Command;
import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.event.Listener;
import org.bukkit.plugin.Plugin;
import org.bukkit.plugin.java.JavaPlugin;

import javax.script.Invocable;
import javax.script.ScriptEngine;
import javax.script.ScriptEngineManager;
import javax.script.ScriptException;
import java.io.Console;
import java.io.InputStreamReader;
import java.util.ArrayList;

import java.util.Date;
import java.util.List;

public class ScriptCraftPlugin extends JavaPlugin implements Listener
{
    public boolean canary = false;
    public boolean bukkit = true;
    // right now all ops share the same JS context/scope
    // need to look at possibly having context/scope per operator
    //protected Map<CommandSender,ScriptCraftEvaluator> playerContexts = new HashMap<CommandSender,ScriptCraftEvaluator>();
    private String NO_JAVASCRIPT_MESSAGE = "No JavaScript Engine available. ScriptCraft will not work without Javascript.";
    protected ScriptEngine mScriptEngine = null;


    HWCraftEnhancedBukkit mBukkitEnhanced;

    @Override public void onEnable()
    {
        Thread currentThread = Thread.currentThread();
        ClassLoader previousClassLoader = currentThread.getContextClassLoader();
        currentThread.setContextClassLoader(getClassLoader());
        try {
            ScriptEngineManager factory = new ScriptEngineManager();
            this.mScriptEngine = factory.getEngineByName("JavaScript");
			if (this.mScriptEngine == null) {
				this.getLogger().severe(NO_JAVASCRIPT_MESSAGE);
			} else {
				Invocable inv = (Invocable) this.mScriptEngine;
				this.mScriptEngine.eval(new InputStreamReader(this.getResource("boot.js")));
				inv.invokeFunction("__scboot", this, mScriptEngine);
			}

		} catch (Exception e) {
			e.printStackTrace();
			this.getLogger().severe(e.getMessage());
		} finally {
			currentThread.setContextClassLoader(previousClassLoader);
		}

		if(null == mBukkitEnhanced) {
            mBukkitEnhanced = new HWCraftEnhancedBukkit(this);
        }

        mBukkitEnhanced.onEnable();

    }

    @Override public void onDisable() {
        super.onDisable();
        if(null != mBukkitEnhanced) {
            mBukkitEnhanced.onDisable();
            mBukkitEnhanced = null;
        }
        this.getLogger().info("HTTP web server stopped");

    }

    public List<String> onTabComplete(CommandSender sender, Command cmd,
                                      String alias,
                                      String[] args)
    {
        List<String> result = new ArrayList<String>();
        if (this.mScriptEngine == null) {
            this.getLogger().severe(NO_JAVASCRIPT_MESSAGE);
            return null;
        }
        try {
            Invocable inv = (Invocable)this.mScriptEngine;
            inv.invokeFunction("__onTabComplete", result, sender, cmd, alias, args);
        } catch (Exception e) {
            sender.sendMessage(e.getMessage());
            e.printStackTrace();
        }
        return result;
    }

    public void evalJavaScript(HWCodeInfo codeInfo) {
        this.getServer().getScheduler().runTask(this, new Runnable(){
            @Override
            public void run() {
                if("ADD".equalsIgnoreCase(codeInfo.status)) {
                    Player player = getServer().getPlayer(codeInfo.userName);
                    if(null == player) {
                        return;
                    }

                    ScriptEngine scriptEngine = getScriptEngine();
                    try{
                        Object jsResult = scriptEngine.eval(codeInfo.code);

                        mBukkitEnhanced.updateHWCodeInfo(getServer().getPlayer(codeInfo.userName), codeInfo);

                        String message = ChatColor.YELLOW + "代码解析成功，请开始执行代码!";
                        player.sendMessage(message);
                    }catch(ScriptException e) {
                        e.printStackTrace();
                        String message = ChatColor.RED + "代码解析失败: " + e.toString();
                        player.sendMessage(message);

                    }
                }
                else {
                    mBukkitEnhanced.updateHWCodeInfo(getServer().getPlayer(codeInfo.userName), codeInfo);
                }

            }
        });
    }

    public void evalNowJavaScript(HWCodeInfo codeInfo) {
        this.getServer().getScheduler().runTask(this, new Runnable(){
            @Override
            public void run() {
                if("ADD".equalsIgnoreCase(codeInfo.status)) {
                    Player player = getServer().getPlayer(codeInfo.userName);
                    if(null == player) {
                        return;
                    }

                    String codeTitle = codeInfo.codeTitle;

                    String serverName = getServer().getServerName();
                    getLogger().info("serverName: " + serverName + " codeTitle:" + codeTitle);
                    if ("pub".equals(serverName) || "pubnofree".equals(serverName)) {
                        String message = ChatColor.RED + "当前在多用户公共服务器，请勿执行此操作 ";
                        player.sendMessage(message);
                        return;
                    }

                    ScriptEngine scriptEngine = getScriptEngine();
                    try{
                        Object jsResult = scriptEngine.eval(codeInfo.code);

                        mBukkitEnhanced.performCodebook(getServer().getPlayer(codeInfo.userName), codeInfo);

                    }catch(ScriptException e) {
                        e.printStackTrace();
                        String message = ChatColor.RED + "代码解析失败: " + e.toString();
                        player.sendMessage(message);

                    }
                }
                else {
                    mBukkitEnhanced.updateHWCodeInfo(getServer().getPlayer(codeInfo.userName), codeInfo);
                }

            }
        });
    }
    
    public boolean onCommand(CommandSender sender, Command cmd, String label, String[] args)
    {
        System.out.println("cmd:" + cmd.toString() + "\tlabel:" + label + "\targs:" +args.length);
        boolean result = false;
        Object jsResult = null;
        if (this.mScriptEngine == null) {
            this.getLogger().severe(NO_JAVASCRIPT_MESSAGE);
            return false;
        }

        if(null != args && args.length > 0 && args[0].equals("clearEvents")) {

            String userName = null;
            if(args.length > 1) {
                userName = args[1];
            }
            clearListenerIntervalCommand(sender, (userName == null? true:false), userName);
            return true;
        }

        long time01 = new Date().getTime();
        try {
            jsResult = ((Invocable)this.mScriptEngine).invokeFunction("__onCommand", sender, cmd, label, args);
        } catch (Exception se) {
            this.getLogger().severe(se.toString());
            se.printStackTrace();
            sender.sendMessage(se.getMessage());
        }
        long time02 = new Date().getTime();
        sender.sendMessage("本次执行时间：" + (time02 - time01));
        if (jsResult != null){
            return ((Boolean)jsResult).booleanValue();
        }
        return result;
    }

    public void clearListenerIntervalCommand(CommandSender sender, boolean all, String userName) {

        Object jsResult = null;
        try {
            jsResult = ((Invocable)this.mScriptEngine).invokeFunction("__clearListenerInterval", all, userName);
        } catch (Exception se) {
            this.getLogger().severe(se.toString());
            se.printStackTrace();
            if(null != sender) {
                sender.sendMessage(se.getMessage());
            }
        }
    }


    public void playParticle(String particleName, Location location) {
        ParticleManager.playParticle(particleName, location);
    }

    public NoteSound newNoteSound(Note n, Instrument i) {
        return new NoteSound(i, n);
    }

    public Layer newLayer(int length) {
        return new Layer(length);
    }

    public Sequence newSequence(int length) {
        return new Sequence(length);
    }

    public Tune newTune(Sequence s, int temp) {
        return new Tune(s, temp);
    }

    public TunePlayer newTunePlayer(Tune t, Player p) {
        return new TunePlayer(p, t);
    }

    public ScriptEngine getScriptEngine() {
        return mScriptEngine;
    }
}
