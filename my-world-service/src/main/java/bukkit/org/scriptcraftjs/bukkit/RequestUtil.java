/*
 * Hello Minecraft! Launcher
 * Copyright (C) 2020  huangyuhui <huanghongxun2008@126.com> and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */
package org.scriptcraftjs.bukkit;

import com.google.gson.JsonObject;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.Charset;
import java.util.Iterator;
import java.util.Map;

public class RequestUtil {

    public static final String USER_AGENT = "Mozilla/5.0";

    public static StringBuffer sendGet(String url) throws Exception {

        URL obj = new URL(url);
        HttpURLConnection con = (HttpURLConnection) obj.openConnection();

        //默认值我GET
        con.setRequestMethod("GET");

        //添加请求头
        con.setRequestProperty("User-Agent", USER_AGENT);
        //con.setInstanceFollowRedirects(true);
        //con.setRequestProperty("Cookie", "XDEBUG_SESSION=XDEBUG_ECLIPSE");

        int responseCode = con.getResponseCode();
//        System.out.println("\nSending 'GET' request to URL : " + url);
//        System.out.println("Response Code : " + responseCode);

        BufferedReader in = new BufferedReader(
                new InputStreamReader(con.getInputStream(), Charset.forName("UTF-8")));
        String inputLine;
        StringBuffer response = new StringBuffer();

        while ((inputLine = in.readLine()) != null) {
            response.append(inputLine);
        }
        in.close();

        //打印结果
        System.out.println(response.toString());

        return response;
    }

    /**
     * 向指定 URL 发送POST方法的请求
     *
     * @param url
     *            发送请求的 URL
     * @param req
     *            请求参数，请求参数应该是 name1=value1&name2=value2 的形式。
     * @param timeout 连接超时时间 /单位毫秒
     * @return 所代表远程资源的响应结果
     */
    public static String sendPost(String url, Map req, int timeout) {
        PrintWriter out = null;
        BufferedReader in = null;
        String result = "";
        try {
            URL realUrl = new URL(url);
            // 打开和URL之间的连接
            HttpURLConnection conn = (HttpURLConnection) realUrl.openConnection();
            conn.setRequestMethod("POST");
            // 设置通用的请求属性
            conn.setRequestProperty("accept", "*/*");
            conn.setRequestProperty("connection", "Keep-Alive");
            conn.setRequestProperty("user-agent",
                    "Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1;SV1)");
            conn.setRequestProperty("content-type", "text/json");
            //conn.setRequestProperty("method","POST");
            conn.setRequestProperty("Cookie", "XDEBUG_SESSION=XDEBUG_ECLIPSE");
            // 发送POST请求必须设置如下两行
            conn.setDoOutput(true);
            conn.setDoInput(true);
            conn.setConnectTimeout(timeout);//连接超时时间
            // 获取URLConnection对象对应的输出流
            StringBuilder sb=new StringBuilder();
            Iterator<String> iterator = req.keySet().iterator();
            while (iterator.hasNext()) {
                String key=iterator.next().toString();
                String val=req.get(key).toString();
                sb.append(key);
                sb.append("=");
                sb.append(val);
                if (iterator.hasNext()) {
                    sb.append("&");
                }
            }


            out = new PrintWriter(conn.getOutputStream());
            // 发送请求参数
            out.print(sb);
            // flush输出流的缓冲
            out.flush();
            // 定义BufferedReader输入流来读取URL的响应
            in = new BufferedReader(
                    new InputStreamReader(conn.getInputStream(),Charset.forName("utf-8")));
            String line;
            while ((line = in.readLine()) != null) {
                result += line;
            }
        } catch (Exception e) {
            System.out.println("发送 POST 请求出现异常！"+e+" url="+url+" param="+req+" time="+timeout);
            e.printStackTrace();
        }
        //使用finally块来关闭输出流、输入流
        finally{
            try{
                if(out!=null){
                    out.close();
                }
                if(in!=null){
                    in.close();
                }
            }
            catch(IOException ex){
                ex.printStackTrace();
            }
        }
        return result;
    }

    public static InputStream sendPostStream(String urls, JsonObject jsonParam) {
        StringBuffer sb=new StringBuffer();
        try {
             URL url = new URL(urls);
             HttpURLConnection conn = (HttpURLConnection) url.openConnection();
             conn.setDoOutput(true);
             // 设置允许输入  
             conn.setDoInput(true);
            // 设置不用缓存  
            conn.setUseCaches(false);
            conn.setRequestMethod("POST");
            conn.setRequestProperty("Connection", "Keep-Alive");
            conn.setRequestProperty("Charset", "UTF-8");
            byte[] data = (jsonParam.toString()).getBytes();
            conn.setRequestProperty("Content-Length", String.valueOf(data.length));
            conn.setRequestProperty("Content-Type","application/json; charset=UTF-8");
            conn.setRequestProperty("accept","application/json");
            conn.connect();
            OutputStream out = new DataOutputStream(conn.getOutputStream());
            out.write((jsonParam.toString()).getBytes());
            out.flush();
            out.close();
            InputStream inputStream = conn.getInputStream();
            return inputStream;
        } catch (Exception e) {
            return null;
        }


    }

}
