import osUtils from 'os-utils';
import fs from "fs";
import os from "os";
import { BrowserWindow } from 'electron';
const POLLING_INTERVAL = 500; //update after every 500ms

export function pollResource(mainWindow: BrowserWindow){
    setInterval(async () => {
       const cpuUsage = await getCpuUsage();
       const ramUsage = getRamUsage();
       const storageData = getStorageData();
       mainWindow.webContents.send('statistics', {
        cpuUsage,
        ramUsage,
        storageUsage: storageData.usage,
       });
    }, POLLING_INTERVAL);
}

export function getStaticData(){
    const totaStorage = getStorageData().total;
    const cpuModel = os.cpus()[0].model;
    const totalMemoryGB = Math.floor(osUtils.totalmem() / 1024);
}

function getCpuUsage() {
    return new Promise(resolve => {
        osUtils.cpuUsage(resolve);
    });
}

function getRamUsage() {
    return 1 - osUtils.freememPercentage();
}

function getStorageData() {
    // Using a simple approach - just report available memory as a proxy
    const total = os.totalmem();
    const free = os.freemem();

    return {
        total: Math.floor(total / 1_000_000_000),
        usage: 1 - free / total,
    };
}