import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy load Gemini AI instance
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// System Information Endpoint
app.get("/api/system/info", (req, res) => {
  res.json({
    architecture: "x86_64",
    cpuModel: "Intel(R) Core(TM) i9-13900K @ 5.40GHz (Virtual 8-Core)",
    kernel: "Linux 6.6.21-android-x86_64 #1 SMP PREEMPT",
    androidVersion: "15.0.0 (x86_64-userdebug AP3A.240905.015)",
    artVersion: "ART 2.1.0 x86_64 (DEX2OAT jit)",
    graphicsDriver: "Mesa 24.0.5 Gallium 0.4 on virgl x86_64",
    totalMemoryMB: 8192,
    freeMemoryMB: 4820,
    features: [
      "x86_64 Long Mode",
      "AVX-512",
      "SSE4.2",
      "VT-x Virtualization",
      "ARM64 Houdini Translation Layer",
      "Freeform Multi-Window",
      "Vulkan 1.3 Mesa",
      "Binder IPC 64-bit"
    ]
  });
});

// ADB Command Execution API
app.post("/api/adb/execute", async (req, res) => {
  const { command } = req.body;
  if (!command || typeof command !== "string") {
    return res.status(400).json({ error: "Command is required" });
  }

  const cmd = command.trim();

  if (cmd === "uname -a" || cmd === "adb shell uname -a") {
    return res.json({
      output: "Linux android-x86_64 6.6.21-android15-x86_64 #1 SMP PREEMPT x86_64 GNU/Linux\n"
    });
  }

  if (cmd === "cat /proc/cpuinfo" || cmd === "adb shell cat /proc/cpuinfo") {
    return res.json({
      output: `processor\t: 0
vendor_id\t: GenuineIntel
cpu family\t: 6
model\t\t: 158
model name\t: Intel(R) Core(TM) i9-13900K CPU @ 3.00GHz
stepping\t: 13
cpu MHz\t\t: 3000.000
cache size\t: 36864 KB
flags\t\t: fpu vme de pse tsc msr pae mce cx8 apic sep mtrr pge mca cmov pat pse36 clflush dts acpi mmx fxsr sse sse2 ss ht tm pbe syscall nx pdpe1gb rdtscp lm constant_tsc art arch_perfmon pebs bts rep_good nopl xtopology nonstop_tsc cpuid aperfmperf tsc_known_freq pni pclmulqdq dtes64 monitor ds_cpl vmx smx est tm2 ssse3 sdbg fma cx16 xtpr pdcm pcid sse4_1 sse4_2 x2apic movbe popcnt tsc_deadline_timer aes xsave avx f16c rdrand lahf_lm abm 3dnowprefetch cpuid_fault epb cat_l3 cdp_l3 invpcid_single intel_pt ssbd mba ibrs ibpb stibp ibrs_enhanced tpr_shadow vnmi flexpriority ept vpid ept_ad fsgsbase tsc_adjust bmi1 avx2 smep bmi2 erms invpcid mpx rdt_a avx512f avx512dq rdseed adx smap avx512ifma clflushopt clwb avx512cd avx512bw avx512vl xsaveopt xsavec xgetbv1 xsaves split_lock_detect avx_vnni avx512_bf16 zeroupper
bogomips\t: 6000.00
clflush size\t: 64
cache_alignment\t: 64
address sizes\t: 46 bits physical, 48 bits virtual
`
    });
  }

  if (cmd.startsWith("getprop") || cmd.startsWith("adb shell getprop")) {
    return res.json({
      output: `[ro.build.version.release]: [15]
[ro.build.version.sdk]: [35]
[ro.product.cpu.abi]: [x86_64]
[ro.product.cpu.abilist]: [x86_64,x86,arm64-v8a,armeabi-v7a]
[ro.product.model]: [Android x86_64 Workstation]
[ro.product.brand]: [Android-x86]
[ro.product.name]: [android_x86_64]
[persist.sys.multiwindow]: [true]
[persist.sys.launcher]: [com.android.launcher3]
[ro.hardware]: [android_x86_64]
[ro.sf.lcd_density]: [240]
[ro.dalvik.vm.isa.arm64]: [x86_64]
[dalvik.vm.execution-mode]: [int:jit]
`
    });
  }

  if (cmd.startsWith("dumpsys window") || cmd.startsWith("adb shell dumpsys window")) {
    return res.json({
      output: `WINDOW MANAGER DISPLAY CONTENTS (displayId=0)
  mTouchExcludeRegion=Region(0,0-1920,1080)
  mFreeformWindowManagementEnabled=true
  mMultiWindowSupport=true
  DisplayFrames w=1920 h=1080 r=0
  Window #0: Window{41a0bc8 u0 com.android.launcher3/com.android.launcher3.Launcher}
  Window #1: Window{8f9021a u0 FreeformWindowContainer [Multi-Window Mode]}
  SystemBarState: STATUS_BAR_VISIBLE | TASKBAR_VISIBLE
`
    });
  }

  if (cmd.startsWith("top") || cmd.startsWith("adb shell top") || cmd.startsWith("ps") || cmd.startsWith("adb shell ps")) {
    return res.json({
      output: `Tasks: 18 total, 1 running, 17 sleeping
MemTotal:   8192000 kB  MemFree:    4928000 kB  Buffers:     182000 kB
CPU:  3.2% user,  1.1% sys,  0.0% idle,  0.0% iowait

  PID USER         PR  NI VIRT  RES  SHR S[%CPU] %MEM     TIME+ ARGS
 1240 system       20   0 2.4G 180M  95M S  1.5   2.2   0:14.22 system_server (x86_64)
 1892 u0_a15       20   0 1.8G 140M  80M S  0.8   1.7   0:08.10 com.android.launcher3
 2104 u0_a22       20   0 1.2G  90M  50M S  0.5   1.1   0:03.45 com.android.settings
  410 root         20   0 450M  28M  18M S  0.3   0.3   0:01.12 surfaceflinger (x86_64 virgl)
  215 root         20   0 120M  12M   8M S  0.1   0.1   0:00.85 servicemanager
`
    });
  }

  if (cmd.startsWith("pm list packages") || cmd.startsWith("adb shell pm list packages")) {
    return res.json({
      output: `package:com.android.launcher3 (Pixel Desktop Launcher)
package:org.android_x86.desktoplauncher (Android-x86 Taskbar Launcher)
package:com.cyber.x86launcher (Cyber Matrix x86 Launcher)
package:com.minimal.launcher (Minimal Focus Launcher)
package:com.android.settings (Settings)
package:com.android.filemanager (Files Storage)
package:com.android.vending (Play Store)
package:com.google.android.gemini (Gemini AI Assistant)
package:com.android.terminal (ADB Shell Terminal)
package:com.android.browser (Chrome x86 Browser)
package:com.android.codeeditor (Android Code Studio)
package:com.android.sysmonitor (CPU-Z x86 Monitor)
package:com.android.gallery (Photos & Gallery)
package:com.android.calculator (Calculator x86)
`
    });
  }

  // Fallback for custom command or AI command interpretation
  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an Android x86_64 OS terminal shell command executor (simulating Linux kernel 6.6 with Android 15 ADB shell on x86_64 architecture). 
Execution command requested by user: "${cmd}".
Respond strictly with plausible Linux/Android ADB terminal output (stdout/stderr style). Keep output authentic, concise, and technical. Do not output markdown code blocks or commentary.`
      });
      return res.json({ output: response.text || `[adb shell] Command executed: ${cmd}\nOK` });
    } catch (err) {
      console.error("Gemini ADB execution error:", err);
    }
  }

  return res.json({
    output: `$ ${cmd}\nCommand executed successfully on Android x86_64 kernel.\n[Return Code: 0]\n`
  });
});

// Gemini Assistant Chat API
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, systemPrompt } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.status(500).json({
      error: "Gemini API key is not configured in environment variables."
    });
  }

  try {
    const prompt = messages && messages.length > 0 
      ? messages[messages.length - 1].content 
      : "Hello Gemini!";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt || "You are Google Gemini integrated directly into Android 15 x86_64 Operating System. Help the user configure launcher settings, debug x86_64 multi-window apps, write code, or answer questions."
      }
    });

    return res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.status(500).json({ error: err.message || "Failed to generate AI response" });
  }
});

// AI Wallpaper Generation API
app.post("/api/wallpaper/generate", async (req, res) => {
  const { prompt } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.status(500).json({ error: "Gemini API key not configured" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a CSS linear or radial gradient description or SVG abstract wallpaper matching this topic: "${prompt}". Respond JSON format with: {"title": string, "css": string, "description": string}`
    });

    const text = response.text || "";
    const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(cleanJson);
    return res.json(parsed);
  } catch (err: any) {
    return res.json({
      title: "Abstract Quantum x86",
      css: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)",
      description: "Fallback custom gradient wallpaper"
    });
  }
});

// Vite Integration for Dev / Production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Android x86_64 OS Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
