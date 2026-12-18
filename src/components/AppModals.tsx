import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MoveHorizontal,
  Share2,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SeoPicture } from './SeoPicture';
import {
  PLAY_STORE_URL,
  PresetGridItem,
  getPresetShareUrl,
  shareOrCopyPresetLink,
} from '../data/presetsData';
import { buildPresetAltText, getPresetSlug } from '../../lib/seoConfig';
import { GooglePlayIcon } from './GooglePlayButton';

interface InstallModalProps {
  open: boolean;
  presetContext?: PresetGridItem | null;
  onClose: () => void;
}

export const InstallPlayModal: React.FC<InstallModalProps> = ({
  open,
  presetContext,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const playStoreUrl = PLAY_STORE_URL;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(playStoreUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close download dialog"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-3">
          <picture className="contents">
            <source
              type="image/avif"
              srcSet="/images/ps-presets-store-logo-96w.avif 1x, /images/ps-presets-store-logo-192w.avif 2x"
            />
            <img
              src="/images/ps-presets-store-logo-96w.webp"
              srcSet="/images/ps-presets-store-logo-96w.webp 1x, /images/ps-presets-store-logo-192w.webp 2x"
              alt="PS Presets Store logo"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-xl bg-white p-0.5 object-contain shadow-xs ring-1 ring-slate-200/80"
            />
          </picture>
          <div className="flex items-center gap-2">
            <GooglePlayIcon className="h-5 w-5" />
            <span className="text-xs font-semibold text-emerald-700">Android Exclusive App</span>
          </div>
        </div>

        <h3
          id="install-modal-title"
          className="font-display mt-3 text-2xl font-extrabold tracking-tight text-slate-950"
        >
          {presetContext
            ? `Install App to Download "${presetContext.title}"`
            : 'Get PS Presets Store on Google Play'}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {presetContext ? (
            <>
              Install <strong>PS Presets Store</strong> on Android and search Post ID{' '}
              <span className="font-mono font-semibold text-blue-600 tabular-nums">
                {presetContext.postId}
              </span>{' '}
              to download this preset in DNG &amp; XMP format.
            </>
          ) : (
            'Scan the QR code with your Android camera or open the Google Play link below.'
          )}
        </p>

        <div className="mt-5 flex justify-center rounded-2xl border border-slate-200 bg-white p-4">
          <QRCodeSVG
            value={playStoreUrl}
            size={148}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#0F172A"
            title="QR code for PS Presets Store on Google Play"
          />
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="text-xs font-semibold text-slate-800">Google Play Store Link</div>
          <div className="mt-1 font-mono text-xs text-slate-500 break-all">{playStoreUrl}</div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 whitespace-nowrap"
            >
              <GooglePlayIcon className="h-4 w-4" />
              <span>Install on Google Play</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Requires Android 8.0+ · Compatible with free Adobe Lightroom Mobile and Desktop Classic.
        </p>
      </div>
    </div>
  );
};

interface PresetPreviewModalProps {
  preset: PresetGridItem | null;
  allPresets?: PresetGridItem[];
  onSwitchPreset?: (preset: PresetGridItem) => void;
  onClose: () => void;
  onDownloadPreset: (preset: PresetGridItem) => void;
}

export const PresetPreviewModal: React.FC<PresetPreviewModalProps> = ({
  preset,
  allPresets = [],
  onSwitchPreset,
  onClose,
  onDownloadPreset,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSliderPos(50);
    setIsDragging(false);
    setLinkCopied(false);
  }, [preset]);

  useEffect(() => {
    if (!preset) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preset, onClose]);

  if (!preset) return null;

  const updateFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preset-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preset preview"
          className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-slate-800 shadow-sm backdrop-blur-md hover:bg-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Exact Airtable Preview (Interactive Before/After Slider when two images exist) */}
        {preset.beforeImage && preset.beforeImage !== preset.afterImage ? (
          <div
            ref={sliderRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison for ${preset.title}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            onKeyDown={handleKeyDown}
            className="relative h-72 w-full select-none overflow-hidden bg-slate-100 touch-none cursor-ew-resize sm:h-96 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {/* After Image Base */}
            <SeoPicture
              src={preset.afterImage}
              alt={buildPresetAltText(preset, 'after')}
              sizes="(max-width: 768px) 100vw, 672px"
              loading="eager"
              draggable={false}
              className="h-full w-full object-cover"
            />

            {/* Before Image Clipped */}
            <div
              aria-hidden="true"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              className="absolute inset-0 overflow-hidden"
            >
              <SeoPicture
                src={preset.beforeImage}
                alt={buildPresetAltText(preset, 'before')}
                ariaHidden
                sizes="(max-width: 768px) 100vw, 672px"
                loading="eager"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Before / After Corner Labels */}
            <div className="pointer-events-none absolute top-4 left-4 rounded-lg bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              Before
            </div>
            <div className="pointer-events-none absolute top-4 right-16 rounded-lg bg-gradient-to-r from-blue-600/90 to-emerald-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              After
            </div>

            {/* Quick Jump Controls */}
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1 rounded-xl bg-slate-950/75 p-1 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setSliderPos(94)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  sliderPos > 80 ? 'bg-white text-slate-950' : 'text-white/85 hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(50)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  sliderPos >= 20 && sliderPos <= 80
                    ? 'bg-white text-slate-950'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Split
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(6)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  sliderPos < 20
                    ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                After
              </button>
            </div>

            {/* Center Slider Handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
            >
              <div className="h-full w-0.5 bg-white shadow-[0_0_10px_rgba(15,23,42,0.4)]" />
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white text-slate-900 shadow-lg">
                <MoveHorizontal className="h-4 w-4 text-blue-600" />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-72 w-full overflow-hidden bg-slate-100 sm:h-96">
            <SeoPicture
              src={preset.afterImage}
              alt={buildPresetAltText(preset, 'after')}
              sizes="(max-width: 768px) 100vw, 672px"
              loading="eager"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Post Name, Post ID & Description Below Comparison */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-600 tabular-nums">
              Post ID: {preset.postId}
            </span>
            <span aria-hidden="true">·</span>
            <span>{preset.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                preset.tier === 'Free' ? 'font-bold text-emerald-600' : 'font-bold text-orange-600'
              }
            >
              {preset.tier}
            </span>
            <span aria-hidden="true">·</span>
            <span>{preset.formats}</span>
          </div>

          <h3
            id="preset-modal-title"
            className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-950"
          >
            {preset.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{preset.description}</p>

          {/* Shareable Post Link Box */}
          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500">Post Share Link</div>
              <div className="truncate font-mono text-xs text-slate-700">
                {getPresetShareUrl(preset)}
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await shareOrCopyPresetLink(preset);
                if (res === 'copied') {
                  setLinkCopied(true);
                  setTimeout(() => setLinkCopied(false), 2200);
                }
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              {linkCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-blue-600" />
                  <span>Share Link</span>
                </>
              )}
            </button>
          </div>

          {/* Related Presets Internal Links */}
          {allPresets.length > 1 && onSwitchPreset && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="text-xs font-semibold text-slate-700">Related Lightroom Presets</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {allPresets
                  .filter((p) => p.id !== preset.id)
                  .slice(0, 3)
                  .map((rel) => (
                    <a
                      key={rel.id}
                      href={`/preset/${getPresetSlug(rel)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSwitchPreset(rel);
                      }}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
                    >
                      {rel.title} ({rel.category})
                    </a>
                  ))}
              </div>
            </div>
          )}

          {/* Download Preset Button -> Opens App Install Prompt */}
          <div className="mt-5 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => onDownloadPreset(preset)}
              className="group relative overflow-hidden inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span className="btn-shimmer-layer" aria-hidden="true" />
              <Download className="h-4 w-4" />
              <span>Download Preset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal policy"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h3
          id="legal-modal-title"
          className="font-display text-xl font-extrabold tracking-tight text-slate-950"
        >
          {type === 'privacy' ? 'Privacy Policy — PS Presets Store' : 'Terms of Use'}
        </h3>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            PS Presets Store respects your creative privacy. Your personal photography and RAW/DNG
            edits stay locally on your Android device or inside your own Adobe Lightroom library—we
            never upload or inspect your photos.
          </p>
          <p>
            Downloaded Free and Pro preset packs (DNG &amp; XMP) grant a personal and commercial
            photography editing license. Redistribution or resale of the preset files themselves is
            prohibited.
          </p>
        </div>
      </div>
    </div>
  );
};
