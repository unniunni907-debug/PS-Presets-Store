import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  Download,
  FileCode2,
  Laptop,
  Sliders,
  Smartphone,
  Wand2,
  Zap,
} from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Download PS Presets Store from Google Play',
    description:
      'Install the lightweight Android app directly from Google Play. No account registration wall required to start browsing.',
    icon: Smartphone,
    accent: 'from-blue-600 to-cyan-500',
  },
  {
    number: '02',
    title: 'Pick a Free or Pro preset pack',
    description:
      'Preview before-and-after results across Portrait, Travel, Moody, and Wedding collections, then tap to download DNG or XMP.',
    icon: Download,
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    number: '03',
    title: 'Import to Lightroom & edit in one tap',
    description:
      'Open directly in Adobe Lightroom Mobile or sync XMP profiles to desktop. Apply the look in one tap and fine-tune anytime.',
    icon: Wand2,
    accent: 'from-orange-500 to-amber-500',
  },
];

export const WorkflowAndFeatures: React.FC = () => {
  const [formatPreview, setFormatPreview] = useState<'DNG' | 'XMP'>('DNG');

  return (
    <>
      {/* Section 6: How It Works (3 Animated Steps) */}
      <section
        id="how-it-works"
        className="relative bg-[#F8FAFC] py-20 sm:py-24 [content-visibility:auto] [contain-intrinsic-size:auto_640px]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-blue-600">Three-Step Workflow</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              From Google Play to finished edit in under 30 seconds
            </h2>
          </motion.div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${step.accent} text-white shadow-sm`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-3xl font-extrabold tracking-tight text-slate-200 tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-slate-950">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Why Choose Us (Asymmetric Bento Grid) */}
      <section id="features" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-600">Built for Creators</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Why photographers choose PS Presets Store
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              Engineered specifically around Android storage, clean RAW profiles, and effortless
              cross-device Lightroom compatibility.
            </p>
          </motion.div>

          {/* Asymmetric 3-Column Bento Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Marquee Wide Card (col-span-2): DNG & XMP Compatibility */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-gradient-to-br from-[#F8FAFC] via-blue-50/50 to-emerald-50/40 p-8 lg:col-span-2"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div className="max-w-md">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
                    <FileCode2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-slate-950">
                    Universal DNG &amp; XMP Compatibility
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Use mobile-friendly DNG files in the free Adobe Lightroom app on Android, or
                    load XMP profiles directly into Lightroom Classic and Camera Raw on Mac or
                    Windows.
                  </p>
                </div>

                {/* Interactive DNG / XMP Spec Switcher */}
                <div className="shrink-0 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:w-56">
                  <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                    {(['DNG', 'XMP'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setFormatPreview(fmt)}
                        className={`rounded-lg py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          formatPreview === fmt
                            ? 'bg-white text-blue-600 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        .{fmt}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3.5 space-y-2 text-xs">
                    <div className="font-semibold text-slate-900">
                      {formatPreview === 'DNG'
                        ? 'Mobile Digital Negative'
                        : 'Desktop Extensible Metadata'}
                    </div>
                    <p className="leading-relaxed text-slate-500">
                      {formatPreview === 'DNG'
                        ? 'Works with free Lightroom Mobile without a Creative Cloud plan.'
                        : 'Batch-syncs across thousands of RAW frames in Lightroom Classic.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 (col-span-1): Instant Download */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-slate-950">
                  Instant Android Download
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  No broken third-party redirect links or confusing archive extractors. Presets save
                  straight into your device folder ready for Lightroom.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-500">
                Direct share-to-Lightroom flow
              </div>
            </motion.div>

            {/* Card 3 (col-span-1): Mobile & Desktop Ready */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-xs">
                  <Laptop className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-slate-950">
                  Mobile &amp; Desktop Ready
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Start editing travel shots on your phone in the field and keep exact color
                  continuity when finishing galleries on desktop.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-500">
                Android · Windows · macOS
              </div>
            </motion.div>

            {/* Card 4 (col-span-1): Regular New Drops */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
                  <CalendarPlus className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-slate-950">
                  Regular New Drops
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Fresh seasonal aesthetics—from summer coastal tones to autumn film grain—added
                  weekly to keep your portfolio current.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-500">
                Weekly Free &amp; Pro releases
              </div>
            </motion.div>

            {/* Card 5 (col-span-1): High-Resolution Color Grading */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-gradient-to-br from-[#F8FAFC] to-orange-50/40 p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-orange-500 text-white shadow-xs">
                  <Sliders className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-slate-950">
                  High-Resolution Color Grading
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Calibrated HSL curves, split-toning, and luminance masking preserve crisp skin
                  tones and RAW dynamic range without compression artifacts.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-500">
                100% non-destructive sliders
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
