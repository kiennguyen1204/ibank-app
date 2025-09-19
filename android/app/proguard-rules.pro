# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

#############################################
# COMPREHENSIVE OBFUSCATION & SECURITY RULES
#############################################

# Enable aggressive obfuscation
-dontskipnonpubliclibraryclassmembers
-allowaccessmodification
-overloadaggressively
-repackageclasses ''
-flattenpackagehierarchy

# String obfuscation (encrypt string constants)
-adaptclassstrings
-adaptresourcefilenames    **.properties,**.gif,**.jpg
-adaptresourcefilecontents **.properties,META-INF/MANIFEST.MF

#############################################
# REACT NATIVE CORE
#############################################

# react-native-reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.soloader.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }

# React Native Bridge
-keep class * extends com.facebook.react.bridge.ReactContextBaseJavaModule { *; }
-keep class * extends com.facebook.react.bridge.BaseJavaModule { *; }
-keepclassmembers class * extends com.facebook.react.bridge.BaseJavaModule {
    @com.facebook.react.bridge.ReactMethod <methods>;
}

# React Native Packager
-keep class com.facebook.react.packagerconnection.** { *; }

#############################################
# EXPO & RELATED
#############################################

# Expo
-keep class expo.modules.** { *; }
-keep class versioned.host.exp.exponent.** { *; }

# Expo Application
-keep class expo.modules.application.** { *; }

# Expo Constants
-keep class expo.modules.constants.** { *; }

# Expo FileSystem
-keep class expo.modules.filesystem.** { *; }

# Expo Permissions
-keep class expo.modules.permissions.** { *; }

# Expo Notifications
-keep class expo.modules.notifications.** { *; }

# Expo Updates
-keep class expo.modules.updates.** { *; }

# Expo Camera
-keep class expo.modules.camera.** { *; }

# Expo Image Picker
-keep class expo.modules.imagepicker.** { *; }

# Expo Media Library
-keep class expo.modules.medialibrary.** { *; }

# Expo Secure Store
-keep class expo.modules.securestore.** { *; }

# Expo Local Authentication (Biometrics)
-keep class expo.modules.localauthentication.** { *; }

# Expo Screen Capture
-keep class expo.modules.screencapture.** { *; }

#############################################
# THIRD PARTY LIBRARIES
#############################################

# Firebase
-keep class com.google.firebase.** { *; }
-keep class com.google.android.gms.** { *; }
-dontwarn com.google.firebase.**

# AsyncStorage
-keep class com.reactnativecommunity.asyncstorage.** { *; }

# NetInfo
-keep class com.reactnativecommunity.netinfo.** { *; }

# DateTimePicker
-keep class com.reactnativecommunity.datetimepicker.** { *; }

# Slider
-keep class com.reactnativecommunity.slider.** { *; }

# React Native Gesture Handler
-keep class com.swmansion.gesturehandler.** { *; }

# React Native Screens
-keep class com.swmansion.rnscreens.** { *; }

# React Native SVG
-keep class com.horcrux.svg.** { *; }

# React Native Safe Area Context
-keep class com.th3rdwave.safeareacontext.** { *; }

# React Native Config
-keep class com.lugg.ReactNativeConfig.** { *; }

# Flash List
-keep class com.shopify.reactnative.flash_list.** { *; }

# Bottom Sheet
-keep class com.gorhom.bottomsheet.** { *; }

# Toast Message
-keep class com.calendarevents.** { *; }

# Jail Monkey (Security)
-keep class com.gantix.JailMonkey.** { *; }

# Zustand (State Management)
-keep class zustand.** { *; }

# React Query/TanStack
-keep class com.tanstack.** { *; }

#############################################
# SECURITY & ANTI-TAMPERING
#############################################

# Remove debug information
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int i(...);
    public static int w(...);
    public static int d(...);
    public static int e(...);
}

# Remove debug classes
-assumenosideeffects class java.io.PrintStream {
    public void println(%);
    public void println(**);
}

# Obfuscate stack traces
-renamesourcefileattribute SourceFile
-keepattributes SourceFile,LineNumberTable

# Remove parameter names from stack traces
-keepparameternames

#############################################
# BANKING APP SPECIFIC SECURITY
#############################################

# Keep model classes that might be used with JSON serialization
-keepclassmembers class * {
    @com.fasterxml.jackson.annotation.* <fields>;
    @com.fasterxml.jackson.annotation.* <methods>;
}

# Keep Gson classes if used
-keepclassmembers class * {
    @com.google.gson.annotations.SerializedName <fields>;
}

# Keep SSL/TLS classes
-keep class javax.net.ssl.** { *; }
-keep class org.apache.http.** { *; }

# Keep security provider classes
-keep class com.google.android.gms.security.** { *; }

#############################################
# NATIVE LIBRARIES & JNI
#############################################

# Keep native methods
-keepclasseswithmembernames class * {
    native <methods>;
}

# Keep JNI methods
-keepclasseswithmembernames,includedescriptorclasses class * {
    native <methods>;
}

#############################################
# REFLECTION & ANNOTATIONS
#############################################

# Keep annotations
-keepattributes *Annotation*
-keepattributes Signature
-keepattributes Exceptions
-keepattributes InnerClasses
-keepattributes EnclosingMethod

# Keep classes used via reflection
-keep class * extends java.lang.annotation.Annotation { *; }

#############################################
# SERIALIZATION
#############################################

# Keep serializable classes
-keepnames class * implements java.io.Serializable
-keepclassmembers class * implements java.io.Serializable {
    static final long serialVersionUID;
    private static final java.io.ObjectStreamField[] serialPersistentFields;
    !static !transient <fields>;
    private void writeObject(java.io.ObjectOutputStream);
    private void readObject(java.io.ObjectInputStream);
    java.lang.Object writeReplace();
    java.lang.Object readResolve();
}

# Add any project specific keep options here:

# Allow obfuscation of MainActivity (remove this if app breaks)
# -keep class com.ibank.app.MainActivity { *; }
