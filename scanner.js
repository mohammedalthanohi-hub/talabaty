import { CapacitorBarcodeScanner } from '@capacitor/barcode-scanner';
window.scannerActive = false;
window.startScanner = async function(purpose='search') {
 if(window.scannerActive) return; window.scannerActive=true;
 try {
  const result=await CapacitorBarcodeScanner.scanBarcode({hint:17,scanInstructions:'وجّه الكاميرا نحو الباركود',scanText:'مسح',cameraDirection:1,scanOrientation:3,android:{scanningLibrary:'zxing'},web:{scannerFPS:15}});
  const code=String(result?.ScanResult??'').trim(); if(code&&typeof window.handleScannedBarcode==='function') window.handleScannedBarcode(code);
 } catch(e) { const m=e?.message||String(e); if(!/cancel|dismiss/i.test(m)) alert('تعذر قراءة الباركود: '+m); }
 finally { window.scannerActive=false; }
};
