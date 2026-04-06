package com.hwcraft.bukkit;

import com.google.gson.Gson;
import com.hwcraft.entity.HWCodeInfo;
import com.hwcraft.utils.JedisHelper;
import net.md_5.bungee.api.ChatColor;
import net.minecraft.server.v1_10_R1.EnumChatFormat;
import org.bukkit.Material;
import org.bukkit.command.Command;
import org.bukkit.command.CommandExecutor;
import org.bukkit.command.CommandSender;
import org.bukkit.configuration.InvalidConfigurationException;
import org.bukkit.configuration.file.FileConfiguration;
import org.bukkit.craftbukkit.v1_10_R1.inventory.CraftMetaBook;
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.block.Action;
import org.bukkit.event.entity.ItemMergeEvent;
import org.bukkit.event.inventory.InventoryCreativeEvent;
import org.bukkit.event.player.*;
import org.bukkit.inventory.Inventory;
import org.bukkit.inventory.ItemStack;
import org.bukkit.inventory.PlayerInventory;
import org.bukkit.inventory.meta.ItemMeta;
import org.bukkit.plugin.Plugin;
import org.bukkit.plugin.java.JavaPlugin;
import org.json.simple.JSONObject;
import org.scriptcraftjs.bukkit.ScriptCraftPlugin;
import redis.clients.jedis.Jedis;

import java.io.File;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Created by michael on 8/25/17.
 */
public class HWCraftEnhancedBukkit {

    ScriptCraftPlugin mPlugin;

    JedisHelper mJedisHelper = null;

    HashMap<String, LinkedList<HWCodeInfo>> mUserCodeMap = new HashMap<>();

    HashMap<String, Long> mUserClickTime = new HashMap<>();

    private static final long CLICK_GAP = 300;

    public HWCraftEnhancedBukkit(ScriptCraftPlugin plugin) {
        mPlugin = plugin;
        mJedisHelper = new JedisHelper(mPlugin);
    }


    public void onEnable() {

        File configFile = new File("HWEnhancedConfig.yml");
        if(configFile.exists() && configFile.isFile() && configFile.canRead()) {
            try {
                mPlugin.getConfig().load(configFile);
            } catch (IOException e) {
                e.printStackTrace();
            } catch (InvalidConfigurationException e) {
                e.printStackTrace();
            }
        }

        // Register our command "kit" (set an instance of your command class as executor)
        this.mPlugin.getCommand("testCommand").setExecutor(new CommandKit());
        this.mPlugin.getCommand("codebox").setExecutor(new CommandCodeBox());
        this.mPlugin.getCommand("reportCmd").setExecutor(new CommandCmdRecord());
        this.mPlugin.getCommand("muteCmd").setExecutor(new CommandCmdMute());

        mPlugin.getServer().getPluginManager().registerEvents(new PlayerEventListener(), mPlugin);

    }

    public void onDisable() {

        mJedisHelper.close();
        PlayerInteractEvent.getHandlerList().unregister((JavaPlugin)mPlugin);
    }

    private static final String HW_MAGIC_BOOK = "HelloWorld代码";
    private static final String HW_MAGIC_CHEST = "代码箱";
    private static final String HW_MAGIC_INVENTORY = "代码背包";

    private HashMap<String, Inventory> mInventoryMap = new HashMap<>();

    private LinkedList<String> mReporterList = new LinkedList<>();

    //mute all persons.
    private boolean mMuteMode = false;

    public void performCodebook(Player player, HWCodeInfo newCodeInfo){
        updateHWCodeInfo(player, newCodeInfo);
        ItemStack item = player.getInventory().getItem(0);
        if(null == player || null == item) {
            return ;
        }
        String userName = player.getDisplayName();
        if(item.getType() == Material.WRITTEN_BOOK) {
            CraftMetaBook meta = (CraftMetaBook)item.getItemMeta();
            if(meta.getTitle().startsWith(HW_MAGIC_BOOK)) {

                long currentTime = new Date().getTime();
                if(mUserClickTime.containsKey(player.getName())) {
                    long lastClickTime = mUserClickTime.get(player.getName());
                    if(( currentTime - lastClickTime) < CLICK_GAP ) {
                        player.sendMessage("不要过快执行代码。");
                        return ;
                    }
                }

                //delete _.
                String subject = meta.getTitle().substring(HW_MAGIC_BOOK.length() + 1);
                String authorName = meta.getAuthor();
                if(subject.matches(".*\\s.*") ) {
                    String message = ChatColor.YELLOW + "文件名含有非法字符。";
                    //player.sendMessage(ChatColor.translateAlternateColorCodes('&', message));
                    player.sendMessage(message);
                    return ;
                }
                if(meta.hasPages() && meta.getPageCount() > 0) {
                    String command = meta.getPage(1);

                    try {
                        subject = URLEncoder.encode(subject, "utf-8");
                    } catch (UnsupportedEncodingException e) {
                        e.printStackTrace();
                    }


                    if(checkCommandExist(authorName, command)) {
                        mUserClickTime.put(player.getName(), new Date().getTime());
                        mPlugin.getLogger().info(userName + "execute Command:" + command);
                        player.sendMessage("开始执行代码书！");
                        player.performCommand("jsp " + command);
                        player.getInventory().remove(item);
                        sendReport(player, "/jsp " + command );
                    }
                    else {
                        mPlugin.getLogger().info(userName + "'s Command:" + command + " not found!");
                        player.sendMessage("无法找到用户对应的代码进行执行！");
                    }
                }

            }
        }
        else if(item.getType() == Material.CHEST){
            String name = item.getItemMeta().getDisplayName();
            if(HW_MAGIC_CHEST.equals(name)) {
                Inventory in = mInventoryMap.get(player.getName());

                //when to update this inventory???
                updateInventory(in, player);

                player.openInventory(in);
                return;
            }
        }
    }

    public void updateHWCodeInfo(Player player, HWCodeInfo newCodeInfo) {
        if(null == player) {
            return ;
        }
        LinkedList<HWCodeInfo> list = mUserCodeMap.get(newCodeInfo.userName);
        Iterator<HWCodeInfo> iterator = list.iterator();
        while(iterator.hasNext()) {
            HWCodeInfo codeInfo = iterator.next();
            if(codeInfo.codeName.equals(newCodeInfo.codeName)) {
                iterator.remove();
                break;
            }
        }
        if("ADD".equalsIgnoreCase(newCodeInfo.status)) {
            list.addFirst(newCodeInfo);
            if(list.size() > 20) {
                list.removeLast();
            }
        }

        updateLastUpdateBook(player);
    }

    private void addWrittenBookChest(Player player) {

        String playerName = player.getName();
        if(!mInventoryMap.containsKey(playerName)) {
            Inventory inventory = mPlugin.getServer()
                    .createInventory(player, 36, HW_MAGIC_INVENTORY);
            mInventoryMap.put(player.getName(), inventory);
        }


        PlayerInventory inventory = player.getInventory();
        //boolean foundBox = false;
        for(ItemStack item : inventory.getContents()) {
            if(null == item ) {
                continue;
            }

            else if(item.getType() == Material.WRITTEN_BOOK){
                CraftMetaBook meta = (CraftMetaBook)item.getItemMeta();

                String bookTitle = meta.getTitle();

                if(bookTitle.startsWith(HW_MAGIC_BOOK)) {

                    String authorName = meta.getAuthor();
                    if(null == authorName || !authorName.equals(playerName)) {
                        inventory.remove(item);
                    }
                    else  {
                        if(meta.hasPages() && meta.getPageCount() > 0) {
                            String command = meta.getPage(1);

                            if(null == command || command.startsWith("temp_")) {
                                inventory.remove(item);
                            }
                        }

                    }
                }
            }

            else if(item.getType() == Material.CHEST ) {
                String name = item.getItemMeta().getDisplayName();
                if(HW_MAGIC_CHEST.equals(name)) {
                    inventory.remove(item);
                }
            }

            else{
                inventory.remove(item);
            }
        }

        if(true) {
            ItemStack itemStack = new ItemStack(Material.CHEST);
            ItemMeta itemMeta = itemStack.getItemMeta();
            itemMeta.setDisplayName(HW_MAGIC_CHEST);
            itemStack.setItemMeta(itemMeta);
            //inventory.addItem(itemStack);
            inventory.setItem(8, itemStack);
        }

        updateLastUpdateBook(player);

        mPlugin.getLogger().info("has add writtenBook for " + playerName);
    }

    private void updateLastUpdateBook(Player player) {
        LinkedList<HWCodeInfo> codeInfoList = mUserCodeMap.get(player.getName());
        if(null != codeInfoList && codeInfoList.size() > 0) {
            HWCodeInfo codeInfo =  codeInfoList.getFirst();
            if(null != codeInfo) {
                    ItemStack itemStack = createMagicBook(player, codeInfo.codeTitle, codeInfo.codeName);
                player.getInventory().setItem(0, itemStack);
            }
        }
    }

    private ItemStack createMagicBook(Player player, String title, String codeName ) {
        String playerName = player.getName();
        ItemStack itemStack = new ItemStack(Material.WRITTEN_BOOK);
        itemStack.setAmount(1);
        String titleName = HW_MAGIC_BOOK + "_";
        try {
            String orignalName = URLDecoder.decode(title,"utf-8");
            titleName += orignalName;
        } catch (UnsupportedEncodingException e) {
            e.printStackTrace();
        }
        mPlugin.getServer().getUnsafe().modifyItemStack(itemStack, "{author:\"" + playerName +"\",title:\""+ titleName + "\", pages:[\""+ codeName +"\"]}");

        return itemStack;
    }

    private void updateInventory(Inventory inventory, Player player) {

        if(null == inventory) {
            return ;
        }
        String userName = player.getDisplayName();
        inventory.clear();

        List<HWCodeInfo> codeInfoList = mUserCodeMap.get(userName);
        if(null != codeInfoList) {
            Iterator<HWCodeInfo> iterator = codeInfoList.iterator();
            while(iterator.hasNext()) {
                HWCodeInfo codeInfo = iterator.next();
                ItemStack itemStack = createMagicBook(player, codeInfo.codeTitle, codeInfo.codeName);
                inventory.addItem(itemStack);

            }
        }
    }



    private boolean checkCommandExist(String userName, String command) {

        List<HWCodeInfo> codeInfoList = mUserCodeMap.get(userName);
        if(null != codeInfoList) {
            Iterator<HWCodeInfo> iterator = codeInfoList.iterator();
            while(iterator.hasNext()) {
                HWCodeInfo codeInfo = iterator.next();
                if(command.equals(codeInfo.codeName)) {
                    return true;
                }
            }
        }
        return false;
    }

    private class PlayerEventListener implements Listener {

        @EventHandler
        public void onInventoryCreative(InventoryCreativeEvent event) {
            Material item = event.getCursor().getType();
            if(item != Material.WRITTEN_BOOK &&  item !=  Material.CHEST) {
                event.setCancelled(true);
            }

        }

        @EventHandler
        public void onJoin(PlayerJoinEvent event) {
            Player player = event.getPlayer();

            String userName = player.getName();

            Jedis jedis = mJedisHelper.getmJedisPool().getResource();
            String redisListName = "hwcraft_kicklist:" + userName;
            if (jedis.exists(redisListName)){
                String kickedTime = jedis.get(redisListName);
                String transDate = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date((Long.parseLong(kickedTime)+8*3600l) * 1000l));
                player.kickPlayer(EnumChatFormat.RED + "你在 " + transDate + " 被管理员踢出！");
            }

            addWrittenBookChest(player);

            FileConfiguration config = mPlugin.getConfig();
            String accountListJsonStr = config.getString("innerserver.account", "");
            String currentdateStr = config.getString("innerserver.currentdate", "");
            List<Map<String,Object>> objMapList;

            mPlugin.getLogger().info("accountListJsonStr : " + accountListJsonStr );

            if (!"".equals(accountListJsonStr) && null != accountListJsonStr) {

                String newstr = accountListJsonStr.replaceAll("=", ":");

                //mPlugin.getLogger().info("newstr : " + newstr );
                Gson gson=new Gson();

                java.lang.reflect.Type type=new com.google.gson.reflect.TypeToken<List<Map<String,Object>>>(){}.getType();
                objMapList=gson.fromJson(newstr, type);

                boolean flag = false;
                String date = "";
                for (Map<String,Object> objMap : objMapList) {
                    String username = (String) objMap.get("username");
                    if (username.equals(player.getName())){
                        flag = true;
                        date = (String) objMap.get("deadtime");
                        break;
                    }
                }

                if (flag){

                    if ("".equals(date) || "0000-00-00 00:00:00".equals(date) || null == date){
                        String leaveMessage = "账号 " + EnumChatFormat.RED + player.getName() + " 不能使用此服务器，请联系管理员！ ";

                        player.kickPlayer(leaveMessage);
                    }

                    SimpleDateFormat sdf=new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
                    try {
                        Date endDate = sdf.parse(date);
                        Date now = sdf.parse(currentdateStr);
                        if (now.getTime() > endDate.getTime()){
                            String leaveMessage = "账号 " + EnumChatFormat.RED + player.getName() + " 已过期,不能使用此服务器，请联系管理员！ ";

                            player.kickPlayer(leaveMessage);
                        }
                    } catch (ParseException e) {
                        e.printStackTrace();
                    }

                } else {
                    String leaveMessage = "账号 " + EnumChatFormat.RED + player.getName() + " 不能使用此服务器，请联系管理员！ ";

                    player.kickPlayer(leaveMessage);
                }

            }



            if(!mUserCodeMap.containsKey(userName)) {
                mUserCodeMap.put(player.getName(), new LinkedList<HWCodeInfo>());
            }

            mJedisHelper.startSubscribePlayer(userName);
        }


        @EventHandler
        public void onUserQuit(PlayerQuitEvent event) {
            String userName = event.getPlayer().getName();

            mJedisHelper.stopSubscribePlayer(userName);

            mPlugin.clearListenerIntervalCommand(null, false, event.getPlayer().getName());

            mUserCodeMap.get(userName).clear();
        }


        @EventHandler
        public void onRespawn(PlayerRespawnEvent event) {
            Player player = event.getPlayer();

            addWrittenBookChest(player);
        }

        @EventHandler
        public void onHit(PlayerInteractEvent event) {
            Action action = event.getAction();
            if(action == Action.LEFT_CLICK_AIR
                    || action == Action.LEFT_CLICK_BLOCK
                    || action == Action.RIGHT_CLICK_AIR
                    || action == Action.RIGHT_CLICK_BLOCK
            ) {
                ItemStack item = event.getItem();
                Player player = event.getPlayer();
                if(null == player || null == item) {
                    return ;
                }
                String userName = player.getDisplayName();
                if(item.getType() == Material.WRITTEN_BOOK) {
                    CraftMetaBook meta = (CraftMetaBook)item.getItemMeta();
                    if(meta.getTitle().startsWith(HW_MAGIC_BOOK)) {
                        event.setCancelled(true);

                        long currentTime = new Date().getTime();
                        if(mUserClickTime.containsKey(player.getName())) {
                            long lastClickTime = mUserClickTime.get(player.getName());
                            if(( currentTime - lastClickTime) < CLICK_GAP ) {
                                player.sendMessage("不要过快执行代码。");
                                return ;
                            }
                        }

                        //delete _.
                        String subject = meta.getTitle().substring(HW_MAGIC_BOOK.length() + 1);
                        String authorName = meta.getAuthor();
                        if(subject.matches(".*\\s.*") ) {
                            String message = ChatColor.YELLOW + "文件名含有非法字符。";
                            //player.sendMessage(ChatColor.translateAlternateColorCodes('&', message));
                            player.sendMessage(message);
                            return ;
                        }
                        if(meta.hasPages() && meta.getPageCount() > 0) {
                            String command = meta.getPage(1);

                            try {
                                subject = URLEncoder.encode(subject, "utf-8");
                            } catch (UnsupportedEncodingException e) {
                                e.printStackTrace();
                            }


                            if(checkCommandExist(authorName, command)) {
                                mUserClickTime.put(player.getName(), new Date().getTime());
                                mPlugin.getLogger().info(userName + "execute Command:" + command);
                                player.sendMessage("开始执行代码书！");
                                player.performCommand("jsp " + command);
                                player.getInventory().remove(item);
                                sendReport(player, "/jsp " + command );
                            }
                            else {
                                mPlugin.getLogger().info(userName + "'s Command:" + command + " not found!");
                                player.sendMessage("无法找到用户对应的代码进行执行！");
                            }
                        }

                    }
                }
                else if(item.getType() == Material.CHEST){
                    String name = item.getItemMeta().getDisplayName();
                    if(HW_MAGIC_CHEST.equals(name)) {
                        Inventory in = mInventoryMap.get(event.getPlayer().getName());

                        //when to update this inventory???
                        updateInventory(in, player);

                        player.openInventory(in);
                        event.setCancelled(true);
                    }
                }
            }
        }

        @EventHandler
        public void onItemMerge(ItemMergeEvent event) {
            ItemStack itemStack = event.getEntity().getItemStack();
            if(itemStack.getType() == Material.WRITTEN_BOOK) {
                CraftMetaBook metaNew = (CraftMetaBook)itemStack.getItemMeta();
                if(metaNew.getTitle().startsWith(HW_MAGIC_BOOK)) {
                    event.getEntity().remove();
                    event.setCancelled(true);
                    return ;
                }


            }
        }

        @EventHandler
        public void onItemDrop(PlayerDropItemEvent event) {
            ItemStack item = event.getItemDrop().getItemStack();

            if(item.getType() == Material.CHEST) {
                String name = item.getItemMeta().getDisplayName();
                if(HW_MAGIC_CHEST.equals(name)) {
                    event.setCancelled(true);
                }
            }
        }
        @EventHandler
        public void onItemPickup(PlayerPickupItemEvent event) {
            ItemStack newItem = event.getItem().getItemStack();
            Player player = event.getPlayer();



            if(newItem.getType() == Material.WRITTEN_BOOK) {
                CraftMetaBook metaNew = (CraftMetaBook)newItem.getItemMeta();
                if(!metaNew.getTitle().startsWith(HW_MAGIC_BOOK)) {
                    return ;
                }


                PlayerInventory inventory = player.getInventory();
                for(ItemStack itemHold : inventory.getContents()) {
                    if(null == itemHold ) {
                        continue;
                    }
                    else if(itemHold.getType() == Material.WRITTEN_BOOK){
                        CraftMetaBook meta = (CraftMetaBook)itemHold.getItemMeta();
                        if(metaNew.getTitle().equals(meta.getTitle())) {
                            event.setCancelled(true);
                            event.getItem().remove();

                        }
                    }
                }
            } else {
                event.setCancelled(true);
                event.getItem().remove();
            }
        }

        @EventHandler
        public void onPlayerCommandPreprecess(PlayerCommandPreprocessEvent event) {

            String message = event.getMessage();
            if(message.startsWith("/reportCmd")) {
                //report command.
                return;
            }
            else if(message.startsWith("/muteCmd")) {
                //mute command.
                return ;
            }
            else if(message.startsWith("/init")) {
                //they need to go to login server.
                return ;
            }
            if(mMuteMode) {
                event.setCancelled(true);
                mPlugin.getLogger().info("Canceled user:  " + event.getPlayer().getDisplayName() + "with command:" + event.getMessage());
                return ;
            }

            FileConfiguration config = mPlugin.getConfig();
            String accountListJsonStr = config.getString("innerserver.account", "");
            List<Map<String,Object>> objMapList;

            String isadmin = "0";

            if (!"".equals(accountListJsonStr) && null != accountListJsonStr) {
                String newstr = accountListJsonStr.replaceAll("=", ":");
                Gson gson=new Gson();
                java.lang.reflect.Type type=new com.google.gson.reflect.TypeToken<List<Map<String,Object>>>(){}.getType();
                objMapList=gson.fromJson(newstr, type);

                for (Map<String,Object> objMap : objMapList) {
                    String username = (String) objMap.get("username");
                    if (username.equals(event.getPlayer().getName())){
                        isadmin = (String) objMap.get("isadmin");
                        break;
                    }
                }

            }

            if ("0".equals(isadmin) && (message.indexOf("defaultgamemode") != -1 || message.indexOf("gamemode") != -1 || message.indexOf("kick") != -1)){
                event.setCancelled(true);
                mPlugin.getLogger().info("Canceled user:  " + event.getPlayer().getDisplayName() + "with command:" + event.getMessage());
                return ;
            }else if(message.indexOf("stop") != -1 || message.indexOf("restart") != -1 || message.indexOf("setidletimeout") != -1){
                event.setCancelled(true);
                mPlugin.getLogger().info("Canceled user:  " + event.getPlayer().getDisplayName() + "with command:" + event.getMessage());
                return ;
            }


            if(event.getPlayer() instanceof Player) {
                sendReport(event.getPlayer(), event.getMessage());
            }

        }
    }

    public class CommandKit implements CommandExecutor {

        @Override
        public boolean onCommand(CommandSender commandSender, Command command, String s, String[] strings) {
            if (commandSender instanceof Player && commandSender.isOp()) {
                Player player = (Player) commandSender;

                // Create a new ItemStack (type: diamond)
                ItemStack diamond = new ItemStack(Material.DIAMOND);

                // Create a new ItemStack (type: brick)
                ItemStack bricks = new ItemStack(Material.BRICK);

                // Set the amount of the ItemStack
                bricks.setAmount(20);

                // Give the player our items (comma-seperated list of all ItemStack)
                player.getInventory().addItem(bricks, diamond);
            }

            // If the player (or console) uses our command correct, we can return true
            return true;
        }
    }

    public class CommandCodeBox implements CommandExecutor {

        @Override
        public boolean onCommand(CommandSender commandSender, Command command, String s, String[] strings) {

            if(commandSender instanceof Player) {
                Player player = (Player) commandSender;

                addWrittenBookChest(player);
            }

            return true;
        }
    }

    public class CommandCmdMute implements CommandExecutor {

        @Override
        public boolean onCommand(CommandSender commandSender, Command command, String s, String[] strings) {

            if(null != strings && strings.length == 1) {
                if(commandSender instanceof Player) {
                    if ( strings[0].equals("off") ) {
                        mMuteMode = false;
                    }
                    else {
                        mMuteMode = true;
                    }
                }
            }

            return true;
        }
    }

    public class CommandCmdRecord implements CommandExecutor {

        @Override
        public boolean onCommand(CommandSender commandSender, Command command, String s, String[] strings) {

            if(null != strings && strings.length == 1) {
                if(commandSender instanceof Player) {
                    Player player = (Player) commandSender;
                    if ( strings[0].equals("on") ) {
                        addReporter(player.getDisplayName());
                    }
                    else {
                        removeReporter(player.getDisplayName());
                    }
                }
            }


            return true;
        }
    }


    private void addReporter(String userName) {
        mReporterList.add(userName);
    }

    private void removeReporter(String userName) {
        Iterator<String> iterator = mReporterList.iterator();
        while(iterator.hasNext()) {
            String name = iterator.next();
            if(name.equals(userName)) {
                iterator.remove();
                break;
            }
        }
    }

    /**
     * send report to Observers.
     * @param user
     * @param cmd
     */
    private void sendReport(Player user, String cmd) {

        if(mReporterList.size() > 0) {
            for (String name : mReporterList) {
                Player player = mPlugin.getServer().getPlayer(name);
                if(null != player && player.isOnline()) {
                    String message = ChatColor.YELLOW + user.getDisplayName() + " start using command:  " + cmd;
                    //player.sendMessage(ChatColor.translateAlternateColorCodes('&', message));
                    player.sendMessage(message);

                }
            }
        }
    }

}
