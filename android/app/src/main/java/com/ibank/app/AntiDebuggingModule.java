package com.ibank.app.antidebug;

import android.os.Debug;
import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class AntiDebuggingModule extends ReactContextBaseJavaModule {
  public static final String NAME = "AntiDebugging";

  public AntiDebuggingModule(ReactApplicationContext reactContext) {
    super(reactContext);
  }

  @NonNull @Override
  public String getName() { return NAME; }

  @ReactMethod
  public void checkDebugger() {
    if (Debug.isDebuggerConnected()) {
      android.os.Process.killProcess(android.os.Process.myPid());
      System.exit(0);
    }
  }

  @ReactMethod
  public void isDebugger(Promise promise) {
    promise.resolve(Debug.isDebuggerConnected());
  }

  @ReactMethod
  public void killIfDebugging() {
    checkDebugger();
  }
}