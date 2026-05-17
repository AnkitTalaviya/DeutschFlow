import type { IScannerControls } from '@zxing/browser';
import { ArrowLeft, Camera, Keyboard } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const controlsRef = useRef<IScannerControls | null>(null);
  const [manualValue, setManualValue] = useState('');
  const [status, setStatus] = useState(() => t('social.pointCameraAtQR'));
  const [scanning, setScanning] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);

  const requestCameraPermission = async () => {
    if (!Capacitor.isNativePlatform()) {
      // Web platform will request permission through browser API
      setPermissionGranted(true);
      return true;
    }

    try {
      const result = await CapacitorCamera.requestPermissions({ permissions: ['camera'] });
      const granted = result.camera === 'granted';
      setPermissionGranted(granted);
      if (!granted) {
        setStatus(t('social.cameraPermissionDenied'));
        setScanning(false);
      } else {
        setStatus(t('social.pointCameraAtQR'));
        setScanning(true);
      }
      return granted;
    } catch (err) {
      console.error('Failed to request camera permission:', err);
      setPermissionGranted(false);
      setStatus(t('social.couldNotRequestCamera'));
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
      setStatus(t('social.notADeutschflowQR'));
      return;
    }

    setStatus(t('social.findingLearner'));
    const user = await findUserByInviteTarget(target);
    if (!user) {
      setStatus(t('social.noLearnerFound'));
      return;
    }

    controlsRef.current?.stop();
    onOpenProfile(user.uid);
  };

  useEffect(() => {
    let mounted = true;

    const initScanner = async () => {
      // First check if permission is already granted
      const hasPermission = await checkCameraPermission();
      if (!mounted) return;

      if (!hasPermission && Capacitor.isNativePlatform()) {
        // If on native and no permission, request it
        const granted = await requestCameraPermission();
        if (!mounted) return;
        if (!granted) {
          setScanning(false);
          return;
        }
      }

      // Now start the scanner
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
          setStatus(t('social.cameraUnavailable'));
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
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          aria-label={t('common.back')}
        >
          <ArrowLeft size={19} />
        </button>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">{t('social.qrCode')}</p>
          <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{t('social.scanToAdd')}</h1>
        </div>
      </header>

      <section className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="aspect-square bg-slate-950">
          {scanning && permissionGranted ? (
            <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-500">
              <Camera size={42} />
              <p className="text-sm font-bold">{permissionGranted === false ? t('social.cameraPermissionDenied') : t('social.cameraPaused')}</p>
            </div>
          )}
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{status}</p>
          {permissionGranted === false && (
            <button
              type="button"
              onClick={() => void requestCameraPermission()}
              className="w-full rounded-2xl bg-indigo-600 px-4 py-2 text-xs font-black uppercase tracking-widest text-white hover:bg-indigo-700"
            >
              {t('social.requestCameraPermission')}
            </button>
          )}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Keyboard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
              <input
                value={manualValue}
                onChange={(event) => setManualValue(event.target.value)}
                placeholder={t('social.usernamePlaceholder')}
                className="h-12 w-full rounded-2xl border border-slate-100 bg-slate-50 pl-11 pr-3 text-sm font-bold outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <button
              type="button"
              onClick={() => void openScannedValue(manualValue)}
              className="rounded-2xl bg-indigo-600 px-4 text-xs font-black uppercase tracking-widest text-white"
            >
              {t('social.open')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
