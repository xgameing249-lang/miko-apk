package com.cvstudio.mikoai;

import android.annotation.SuppressLint;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;

/** Saves a file from the app cache into the phone's shared Movies / Music / Pictures / Download folder (shows in Gallery). */
@CapacitorPlugin(name = "MikoGallery")
public class MikoGalleryPlugin extends Plugin {

    @SuppressLint("NewApi")
    @PluginMethod
    public void save(PluginCall call) {
        String path = call.getString("path");
        String name = call.getString("name");
        String mime = call.getString("mime");
        if (path == null || path.length() == 0) {
            call.reject("File ka path nahi mila");
            return;
        }
        if (name == null || name.length() == 0) {
            name = "miko_export.mp4";
        }
        if (mime == null || mime.length() == 0) {
            mime = "video/mp4";
        }
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            call.reject("Is Android version par seedha save nahi hota");
            return;
        }
        InputStream in = null;
        OutputStream out = null;
        try {
            if (path.startsWith("file://")) {
                path = Uri.parse(path).getPath();
            }
            File src = new File(path);
            if (!src.exists()) {
                call.reject("File nahi mili");
                return;
            }
            String folder;
            Uri collection;
            if (mime.startsWith("video")) {
                folder = "Movies/MIKO AI";
                collection = MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
            } else if (mime.startsWith("audio")) {
                folder = "Music/MIKO AI";
                collection = MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
            } else if (mime.startsWith("image")) {
                folder = "Pictures/MIKO AI";
                collection = MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
            } else {
                folder = "Download/MIKO AI";
                collection = MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
            }
            ContentResolver resolver = getContext().getContentResolver();
            ContentValues values = new ContentValues();
            values.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
            values.put(MediaStore.MediaColumns.MIME_TYPE, mime);
            values.put(MediaStore.MediaColumns.RELATIVE_PATH, folder);
            values.put(MediaStore.MediaColumns.IS_PENDING, 1);
            Uri uri = resolver.insert(collection, values);
            if (uri == null) {
                call.reject("Gallery me file nahi ban payi");
                return;
            }
            out = resolver.openOutputStream(uri);
            if (out == null) {
                call.reject("Gallery file khul nahi payi");
                return;
            }
            in = new FileInputStream(src);
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
            }
            out.flush();
            out.close();
            out = null;
            ContentValues done = new ContentValues();
            done.put(MediaStore.MediaColumns.IS_PENDING, 0);
            resolver.update(uri, done, null, null);
            JSObject ret = new JSObject();
            ret.put("uri", uri.toString());
            ret.put("folder", folder);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Save fail: " + e.getMessage());
        } finally {
            try {
                if (in != null) in.close();
            } catch (Exception ignored) {
            }
            try {
                if (out != null) out.close();
            } catch (Exception ignored) {
            }
        }
    }
}
