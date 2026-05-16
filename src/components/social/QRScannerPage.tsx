import type { IScannerControls } from '@zxing/browser';
import { ArrowLeft, Camera, Keyboard } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Camera as CapacitorCamera } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';

import { parseInviteTarget } from '../../lib/social/inviteService';
import { findUserByInviteTarget } from '../../lib/social/userSearchService';

export function QRScannerPage({
  onBack,
  onOpenProfile,
}: {
  onBack: () => void;
  onOpenProfile: (uid: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const controlsRef = useRef<IScannerControls | null>(null);
  const [manualValue, setManualValue] = useState('');
  const [status, setStatus] = useState('Point the camera at a DeutschFlow QR code.');
  const [scanning, setScanning] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);

  const requestCameraPermission = async () => {
    if (!Capacitor.isNativePlatform()) {
      setPermissionGranted(true);
      return true;
    }

    try {
      const result = await CapacitorCamera.requestPermissions({ permissions: ['camera'] });
      const granted = result.camera === 'granted';
      setPermissionGranted(granted);
      if (!granted) {
        setStatus('Camera permission denied. Please enable it in your device settings.');
        setScanning(false);
      } else {
        setStatus('Point the camera at a DeutschFlow QR code.');
        setScanning(true);
      }
      return granted;
    } catch (err) {
      console.error('Failed to request camera permission:', err);
      setPermissionGranted(false);
      setStatus('Could not request camera permission. Please enable it in your device settings.');
      setScanning(false);
      return false;
    }
  };

  const checkCameraPermission = async () => {
    if (!Capacitor.isNativePlatform()) {
      setPermissionGranted(true);
      return true;
    }

    try {
      const result = await CapacitorCamera.checkPermissions();
      const granted = result.camera === 'granted';
      setPermissionGranted(granted);
      return granted;
    } catch {
      return false;
    }
  };

  const openScannedValue = async (value: string) => {
    const target = parseInviteTarget(value);
    if (!target) {
      setStatus('That QR code is not a DeutschFlow invite.');
      return;
    }

    setStatus('Finding learner...');
    const user = await findUserByInviteTarget(target);
    if (!user) {
      setStatus('No learner found for that code.');
      return;
    }

    controlsRef.current?.stop();
    onOpenProfile(user.uid);
  };

  useEffect(() => {
    let mounted = true;

    const initScanner = async () => {
      const hasPermission = await checkCameraPermission();
      if (!mounted) return;

      if (!hasPermission && Capacitor.isNativePlatform()) {
        const granted = await requestCameraPermission();
        if (!mounted) return;
        if (!granted) {
          setScanning(false);
          return;
        }
      }

      if (!scanning || !videoRef.current || !mounted) return;

      import('@zxing/browser')
        .then(({ BrowserMultiFormatReader }) => {
          if (!mounted || !videoRef.current) return null;
          const reader = new BrowserMultiFormatReader();
          return reader.decodeFromVideoDevice(undefined, videoRef.current, (result) => {
            if (!mounted || !result) return;
            void openScannedValue(result.getText());
          });
        })
        .then((controls) => {
          if (!controls || !mounted) return;
          if (!scanning) {
            controls.stop();
            return;
          }
          controlsRef.current = controls;
        })
        .catch((err) => {
          if (!mounted) return;
          console.error('QR scanner failed:', err);
          setStatus('Camera access is unavailable. Paste an invite link or username below.');
          setScanning(false);
        });
    };

    if (permissionGranted === false) {
      setScanning(false);
      return () => {
        mounted = false;
        controlsRef.current?.stop();
        controlsRef.current = null;
      };
    }

    void initScanner();

    return () => {
      mounted = false;
      controlsRef.current?.stop();
      controlsRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [permissionGranted, scanning]);

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 pb-28 sm:p-6 sm:pb-32">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Back"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A24E]">QR code</p>
          <h1 className="font-serif text-2xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Scan to add</h1>
        </div>
      </header>

      <section className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="aspect-square bg-[#0E2547]">
          {scanning && permissionGranted ? (
            <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-[rgba(250,246,236,0.38)]">
              <Camera size={42} />
              <p className="text-sm font-bold">{permissionGranted === false ? 'Camera permission denied' : 'Camera paused'}</p>
            </div>
          )}
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{status}</p>
          {permissionGranted === false && (
            <button
              type="button"
              onClick={() => void requestCameraPermission()}
              className="w-full rounded-full bg-[#0E2547] px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-[#FAF6EC] hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              Request Camera Permission
            </button>
          )}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Keyboard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
              <input
                value={manualValue}
                onChange={(event) => setManualValue(event.target.value)}
                placeholder="@username or invite link"
                className="h-12 w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] pl-11 pr-3 text-sm font-bold text-[#0E2547] outline-none focus:border-[#C9A24E] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]"
              />
            </div>
            <button
              type="button"
              onClick={() => void openScannedValue(manualValue)}
              className="rounded-full bg-[#0E2547] px-4 text-xs font-bold uppercase tracking-widest text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              Open
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
