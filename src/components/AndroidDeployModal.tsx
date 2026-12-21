import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Package,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface AndroidDeployModalProps {
  onClose: () => void;
}

type BuildTab = 'twa' | 'capacitor';

export const AndroidDeployModal: React.FC<AndroidDeployModalProps> = ({ onClose }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<BuildTab>('twa');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);

  const liveUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/`
      : 'https://ais-pre-jkml2lajhuth74ptffm7y4-992846015011.europe-west2.run.app/';

  const bubblewrapCmd = `npx @bubblewrap/cli init --manifest ${liveUrl}manifest.webmanifest && npx @bubblewrap/cli build`;
  const capacitorCmd = `npm install @capacitor/core @capacitor/cli @capacitor/android && npm run build && npx cap add android && npx cap sync android && npx cap open android`;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleInstallClick = async () => {
    const ok = await install();
    if (ok) {
      setInstallFeedback('Added to your home screen! You can launch it offline anytime.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-5 bg-[#1D2B44]/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="android-deploy-title"
    >
      <div className="w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-5 sm:p-6 shadow-[0_8px_0_#1D2B44] text-[#1D2B44]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#10B981] border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] flex items-center justify-center text-white shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="android-deploy-title"
                className="font-display font-bold text-2xl leading-tight"
              >
                Android APK &amp; Play Store
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                Package ID: <span className="font-mono">com.happykidabd.puzzle</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Android export modal"
            className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-[#1D2B44] text-[#1D2B44] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Instant Install Card (Android Chrome / PWA) */}
        <div className="bg-emerald-50 border-2 border-[#1D2B44] rounded-2xl p-4 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-display font-bold text-lg flex items-center gap-2">
                <Download className="w-5 h-5 text-emerald-700" />
                <span>Play Offline on Phone</span>
              </div>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">
                {isInstalled
                  ? 'Happy kid ABD is already installed on this device!'
                  : isIOS
                  ? 'In Safari, tap Share then "Add to Home Screen" to play full-screen.'
                  : 'Install directly as a standalone Android web app with offline support.'}
              </p>
            </div>

            {isInstallable && !isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-sm border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Install App</span>
              </button>
            )}
          </div>

          {installFeedback && (
            <p className="text-xs font-bold text-emerald-800 mt-2">{installFeedback}</p>
          )}
        </div>

        {/* Live Web App URL for PWABuilder / Bubblewrap */}
        <div className="bg-amber-50 border-2 border-[#1D2B44]/30 rounded-2xl p-3.5 mb-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Live HTTPS App URL
            </span>
            <button
              type="button"
              onClick={() => handleCopy('url', liveUrl)}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-[#1D2B44]/40 hover:bg-slate-50 cursor-pointer"
            >
              {copiedKey === 'url' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          </div>
          <code className="block text-xs font-mono bg-white border border-slate-200 rounded-xl px-3 py-2 break-all text-slate-800">
            {liveUrl}
          </code>
        </div>

        {/* Method Tabs: Play Store TWA vs Capacitor Offline APK */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            type="button"
            onClick={() => setActiveTab('twa')}
            className={`min-h-[42px] px-3 py-2 rounded-xl font-display font-bold text-sm border-2 transition-colors cursor-pointer ${
              activeTab === 'twa'
                ? 'bg-[#FACC15] border-[#1D2B44] shadow-[0_3px_0_#1D2B44]'
                : 'bg-white border-slate-300 text-slate-600 hover:border-[#1D2B44]/50'
            }`}
          >
            PWABuilder / TWA (Fastest)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('capacitor')}
            className={`min-h-[42px] px-3 py-2 rounded-xl font-display font-bold text-sm border-2 transition-colors cursor-pointer ${
              activeTab === 'capacitor'
                ? 'bg-[#FACC15] border-[#1D2B44] shadow-[0_3px_0_#1D2B44]'
                : 'bg-white border-slate-300 text-slate-600 hover:border-[#1D2B44]/50'
            }`}
          >
            Capacitor Offline APK
          </button>
        </div>

        {activeTab === 'twa' ? (
          <div className="bg-white border-2 border-[#1D2B44] rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Package className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm font-medium text-slate-700 space-y-1.5">
                <p>
                  <strong>No Android Studio needed with PWABuilder:</strong> Paste your Shared
                  HTTPS URL into{' '}
                  <a
                    href="https://www.pwabuilder.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-bold text-sky-700 underline"
                  >
                    pwabuilder.com <ExternalLink className="w-3 h-3" />
                  </a>{' '}
                  and select <strong>Package for Stores &rarr; Android</strong> to download both a
                  sideloadable <code>.apk</code> and a Play Store <code>.aab</code> bundle.
                </p>
                <p>
                  Or run Google&apos;s Bubblewrap CLI locally to build a signed Trusted Web Activity:
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border-2 border-[#1D2B44]">
              <div className="flex items-center justify-between px-3 py-1.5 bg-slate-800 text-slate-200 text-[11px] font-bold">
                <span>Terminal Command (Bubblewrap TWA)</span>
                <button
                  type="button"
                  onClick={() => handleCopy('bubblewrap', bubblewrapCmd)}
                  className="px-2.5 py-0.5 rounded-md bg-slate-700 hover:bg-slate-600 text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'bubblewrap' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 overflow-x-auto">
                {bubblewrapCmd}
              </pre>
            </div>
          </div>
        ) : (
          <div className="bg-white border-2 border-[#1D2B44] rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Package className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-medium text-slate-700">
                <code>capacitor.config.ts</code> is already configured in the project root. Export
                this project and run these commands in a terminal with Android Studio installed:
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border-2 border-[#1D2B44]">
              <div className="flex items-center justify-between px-3 py-1.5 bg-slate-800 text-slate-200 text-[11px] font-bold">
                <span>Terminal Command (Capacitor Android)</span>
                <button
                  type="button"
                  onClick={() => handleCopy('capacitor', capacitorCmd)}
                  className="px-2.5 py-0.5 rounded-md bg-slate-700 hover:bg-slate-600 text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'capacitor' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 overflow-x-auto">
                {capacitorCmd}
              </pre>
            </div>

            <p className="text-xs text-slate-600 font-medium">
              In Android Studio, use <strong>Build &rarr; Build APK(s)</strong> for direct testing,
              or <strong>Build &rarr; Generate Signed Bundle / APK &rarr; Android App Bundle (.aab)</strong>{' '}
              for Google Play Store upload.
            </p>
          </div>
        )}

        {/* Google Play Console Checklist */}
        <div className="mt-4 bg-sky-50 border-2 border-[#1D2B44]/25 rounded-2xl p-3.5 text-xs text-slate-700 space-y-1">
          <div className="font-display font-bold text-sm text-[#1D2B44] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-700" />
            <span>Google Play Console Checklist</span>
          </div>
          <p>
            1. Upload the signed <code>.aab</code> in Google Play Console &rarr; Testing / Production.
          </p>
          <p>
            2. Because this app is for kids, complete the <strong>Target Audience (Families)</strong>{' '}
            and <strong>Data Safety</strong> declarations (zero personal data collected; saves stay
            on-device).
          </p>
          <p>
            3. Full step-by-step instructions are saved in <code>ANDROID_PLAY_STORE_DEPLOY.md</code>.
          </p>
        </div>
      </div>
    </div>
  );
};
