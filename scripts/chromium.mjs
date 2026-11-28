import { access } from 'node:fs/promises';
import { chromium } from 'playwright-core';

export async function openChromium() {
  const paths = [process.env.CHROME_PATH, chromium.executablePath(), 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  for (const path of paths.filter(Boolean)) {
    try { await access(path); } catch { continue; }
    return chromium.launch({executablePath:path,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  }
  throw new Error('Set CHROME_PATH to your local Chromium executable.');
}
