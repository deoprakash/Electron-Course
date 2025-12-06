import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

contextBridge.exposeInMainWorld('electron', {
    subscribeStatistics: (callback: (statistics: unknown) => void) => {
        const listener = (_: IpcRendererEvent, stats: unknown) => callback(stats);
        ipcRenderer.on('statistics', listener);
        return () => ipcRenderer.removeListener('statistics', listener);
    },
    getStaticData: () => console.log('static'),
});