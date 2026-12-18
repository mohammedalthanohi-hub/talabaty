import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

function downloadInBrowser(filename, base64Data, mimeType) {
  const binary = atob(base64Data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const blob = new Blob([bytes], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

window.saveExportFile = async function(filename, base64Data, mimeType) {
  if (window.Capacitor?.isNativePlatform?.()) {
    const safeName = String(filename || 'report.xlsx').replace(/[\\/:*?"<>|]/g, '_');
    const saved = await Filesystem.writeFile({
      path: safeName,
      data: base64Data,
      directory: Directory.Cache,
      recursive: true
    });
    await Share.share({
      title: safeName,
      text: 'ملف التصدير من تطبيق طلباتي',
      files: [saved.uri],
      dialogTitle: 'حفظ أو مشاركة الملف'
    });
    return saved;
  }
  downloadInBrowser(filename, base64Data, mimeType);
};
