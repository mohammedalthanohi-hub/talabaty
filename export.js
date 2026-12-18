import { FileSharer } from '@capgo/capacitor-file-sharer';
window.saveExportFile=async function(filename,base64Data,mimeType){
 if(window.Capacitor?.isNativePlatform?.()) return FileSharer.save({filename,contentType:mimeType,base64Data,android:{saveDirectory:'downloads',relativePath:'Download/Al-Rubaie Market'}});
 const blob=new Blob([Uint8Array.from(atob(base64Data),c=>c.charCodeAt(0))],{type:mimeType});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
