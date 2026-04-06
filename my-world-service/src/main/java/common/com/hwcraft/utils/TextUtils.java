package com.hwcraft.utils;

public class TextUtils {

    public static boolean isEmpty(String str) {
        if(null != str && str.length() > 0) {
            return false;
        }
        return true;
    }
}
