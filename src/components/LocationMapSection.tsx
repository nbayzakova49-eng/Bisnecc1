import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';

type MapMode = 'interactive' | 'schematic';
type ZoomScale = 'street' | 'center' | 'valley';

const LAT = 42.2131;
const LNG = 75.7575;

const ZOOM_DELTAS: Record<ZoomScale, number> = {
  street: 0.0045,
  center: 0.012,
  valley: 0.045,
};

export function LocationMapSection() {
  const { lang } = useLanguage();
  const l = SITE_TRANSLATIONS[lang].location;

  const [mapMode, setMapMode] = useState<MapMode>('interactive');
  const [zoomScale, setZoomScale] = useState<ZoomScale>('center');
  const [copied, setCopied] = useState(false);

  const delta = ZOOM_DELTAS[zoomScale];
  const bbox = `${(LNG - delta).toFixed(4)}%2C${(LAT - delta * 0.65).toFixed(4)}%2C${(
    LNG + delta
  ).toFixed(4)}%2C${(LAT + delta * 0.65).toFixed(4)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${LAT}%2C${LNG}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${l.streetAddress}, 722600`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="location" className="py-16 lg:py-24 bg-[#F6F7F8] border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{l.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-[1.15] tracking-tight">
              {l.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={l.modeAria}
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mapMode === 'interactive'}
              onClick={() => setMapMode('interactive')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mapMode === 'interactive'
                  ? 'bg-[#0D5C46] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {l.tabInteractive}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mapMode === 'schematic'}
              onClick={() => setMapMode('schematic')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mapMode === 'schematic'
                  ? 'bg-[#0D5C46] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {l.tabSchematic}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#0D5C46] mb-1.5">{l.exactAddressLabel}</p>
                <p className="font-serif text-2xl font-semibold text-[#111827] leading-snug">
                  {l.streetAddress}
                </p>
                <p className="text-sm text-[#4B5563] mt-1.5">{l.regionAddress}</p>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyAddress()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#111827] bg-[#F6F7F8] hover:bg-slate-200/70 border border-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0D5C46]" aria-hidden="true" />
                    <span>{l.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#4B5563]" aria-hidden="true" />
                    <span>{l.copyBtn}</span>
                  </>
                )}
              </button>

              <dl className="space-y-4 pt-5 border-t border-slate-200 text-sm">
                <div>
                  <dt className="text-xs text-[#4B5563]">{l.coordsLabel}</dt>
                  <dd className="font-medium text-[#111827] mt-0.5 tabular-nums">
                    42.2131° N, 75.7575° E
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B5563]">{l.landmarkLabel}</dt>
                  <dd className="text-[#374151] mt-0.5 leading-relaxed">{l.landmarkText}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B5563]">{l.hoursLabel}</dt>
                  <dd className="font-medium text-[#111827] mt-0.5 tabular-nums">{l.hoursText}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-medium text-[#4B5563]">{l.routesHeading}</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://2gis.kg/search/%D0%9A%D0%BE%D1%87%D0%BA%D0%BE%D1%80%20%D0%91.%20%D0%98%D1%81%D0%B0%D0%BA%D0%B5%D0%B5%D0%B2%D0%B0%2025"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] bg-[#F6F7F8] hover:border-[#0D5C46] border border-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>2ГИС</span>
                  <ExternalLink className="h-3 w-3 text-[#4B5563]" aria-hidden="true" />
                </a>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LNG}#map=16/${LAT}/${LNG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] bg-[#F6F7F8] hover:border-[#0D5C46] border border-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>OpenStreetMap</span>
                  <ExternalLink className="h-3 w-3 text-[#4B5563]" aria-hidden="true" />
                </a>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(l.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111827] bg-[#F6F7F8] hover:border-[#0D5C46] border border-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3 text-[#4B5563]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col min-h-[380px] lg:min-h-[460px]">
            {mapMode === 'interactive' ? (
              <>
                <div className="px-4 py-3 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#111827]">
                    <MapPin className="h-4 w-4 text-[#0D5C46] shrink-0" aria-hidden="true" />
                    <span>{l.streetAddress}</span>
                  </div>

                  <div className="flex items-center gap-1 bg-[#F6F7F8] p-1 rounded-md border border-slate-200">
                    {(Object.keys(ZOOM_DELTAS) as ZoomScale[]).map((scale) => {
                      const active = zoomScale === scale;
                      return (
                        <button
                          key={scale}
                          type="button"
                          onClick={() => setZoomScale(scale)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-white text-[#111827] shadow-xs'
                              : 'text-[#4B5563] hover:text-[#111827]'
                          }`}
                        >
                          {l.zoomLabels[scale]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[340px] bg-slate-100">
                  <iframe
                    title={l.iframeTitle}
                    src={osmEmbedUrl}
                    loading="lazy"
                    className="w-full h-full min-h-[340px] border-0"
                  />
                </div>
              </>
            ) : (
              <div className="flex-1 bg-[#F9FAFB] p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <p className="text-sm font-semibold text-[#111827]">{l.schematicTitle}</p>
                  <span className="text-xs text-[#4B5563] tabular-nums">{l.schematicScale}</span>
                </div>

                <div className="relative my-4 flex-1 min-h-[280px] rounded-md border border-slate-200 bg-white overflow-hidden">
                  <svg
                    viewBox="0 0 800 380"
                    role="img"
                    aria-label={l.schematicTitle}
                    className="w-full h-full"
                  >
                    <rect width="800" height="380" fill="#F8FAFC" />
                    <rect x="60" y="55" width="210" height="105" rx="6" fill="#EEF2F6" stroke="#E2E8F0" />
                    <rect x="315" y="55" width="225" height="105" rx="6" fill="#EEF2F6" stroke="#E2E8F0" />
                    <rect x="585" y="55" width="155" height="105" rx="6" fill="#EEF2F6" stroke="#E2E8F0" />
                    <rect x="60" y="210" width="210" height="115" rx="6" fill="#EEF2F6" stroke="#E2E8F0" />
                    <rect x="315" y="210" width="225" height="115" rx="6" fill="#E6F0EC" stroke="#B7D4C8" />
                    <rect x="585" y="210" width="155" height="115" rx="6" fill="#EEF2F6" stroke="#E2E8F0" />

                    <line x1="0" y1="185" x2="800" y2="185" stroke="#CBD5E1" strokeWidth="18" />
                    <line x1="0" y1="185" x2="800" y2="185" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="8 6" />
                    <text x="26" y="170" fill="#475569" fontSize="12" fontWeight="600">
                      {l.schematicHighway}
                    </text>

                    <line x1="292" y1="15" x2="292" y2="365" stroke="#0D5C46" strokeOpacity="0.25" strokeWidth="14" />
                    <text
                      x="278"
                      y="340"
                      fill="#0D5C46"
                      fontSize="12"
                      fontWeight="600"
                      transform="rotate(-90 278 340)"
                    >
                      {l.schematicStreet}
                    </text>

                    <line x1="562" y1="15" x2="562" y2="365" stroke="#E2E8F0" strokeWidth="10" />

                    <g transform="translate(345, 250)">
                      <circle cx="0" cy="0" r="22" fill="#0D5C46" fillOpacity="0.14" />
                      <circle cx="0" cy="0" r="10" fill="#0D5C46" stroke="#FFFFFF" strokeWidth="3" />
                      <rect x="20" y="-24" width="220" height="54" rx="6" fill="#0B192C" />
                      <text x="32" y="-3" fill="#D1A85C" fontSize="11" fontWeight="600">
                        {l.schematicHouse}
                      </text>
                      <text x="32" y="16" fill="#FFFFFF" fontSize="13" fontWeight="600">
                        {l.schematicStreet}, 25
                      </text>
                    </g>
                  </svg>
                </div>

                <p className="text-xs text-[#4B5563]">{l.schematicParking}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
