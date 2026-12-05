import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Truck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { ResidentCompany, SectorFilter, SectorKey } from '../types';
import { ResilientImage } from './ResilientImage';

interface ClustersAndDirectoryProps {
  onSelectResident: (company: ResidentCompany) => void;
}

const SECTOR_TABS: SectorFilter[] = ['all', 'agro', 'craft', 'tourism', 'logistics'];

export function ClustersAndDirectory({ onSelectResident }: ClustersAndDirectoryProps) {
  const { lang } = useLanguage();
  const c = SITE_TRANSLATIONS[lang].clusters;
  const d = SITE_TRANSLATIONS[lang].directory;

  const [selectedSector, setSelectedSector] = useState<SectorFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResidents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return d.residents.filter((company) => {
      const matchesSector = selectedSector === 'all' || company.sector === selectedSector;
      const matchesQuery =
        !q ||
        company.name.toLowerCase().includes(q) ||
        company.specialty.toLowerCase().includes(q) ||
        company.location.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [d.residents, selectedSector, searchQuery]);

  const handleClusterJump = (sector: SectorKey) => {
    setSelectedSector(sector);
    const el = document.getElementById('directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Industry Clusters Asymmetric Section */}
      <section id="sectors" className="py-16 lg:py-24 bg-[#F6F7F8] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{c.eyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#111827] leading-[1.12] tracking-tight">
                {c.title}
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] max-w-sm leading-relaxed">{c.hint}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {c.items.map((cluster, idx) => {
              const isWide = idx === 0 || idx === 3;
              const colSpanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
              const sectorLabel = d.sectorLabels[cluster.sector];

              if (!cluster.imageSrc) {
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => handleClusterJump(cluster.sector)}
                    className={`${colSpanClass} text-left bg-[#0B192C] text-white rounded-lg border border-slate-800 p-7 sm:p-8 flex flex-col justify-between hover:bg-[#112540] transition-colors duration-150 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span className="text-xs font-medium text-slate-300 tabular-nums">
                          {cluster.enterprisesCount} {c.enterprisesSuffix} · {cluster.exportShare}
                        </span>
                        <Truck className="h-5 w-5 text-[#D1A85C] shrink-0" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mb-3">
                        {cluster.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                        {cluster.description}
                      </p>
                    </div>
                    <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-sm font-medium text-white">
                      <span>{c.openTextCardAction}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => handleClusterJump(cluster.sector)}
                  className={`${colSpanClass} text-left bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#0D5C46]/60 transition-colors duration-150 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]`}
                >
                  <div>
                    <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      <ResilientImage
                        src={cluster.imageSrc}
                        alt={cluster.imageAlt || cluster.title}
                        fallbackTitle={cluster.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="text-xs font-medium text-[#4B5563] tabular-nums mb-2">
                        {sectorLabel} · {cluster.enterprisesCount} {c.enterprisesSuffix} ·{' '}
                        {cluster.exportShare}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-[#111827] mb-2.5">
                        {cluster.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {cluster.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between text-sm font-medium text-[#0D5C46]">
                    <span>{c.openAllAction}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Resident Directory */}
      <section id="directory" className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{d.eyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-[1.15] tracking-tight">
                {d.title}
              </h2>
            </div>

            <p className="text-sm text-[#4B5563] tabular-nums">
              {d.shownPrefix} {filteredResidents.length} {d.shownMiddle} {d.residents.length}{' '}
              {d.shownSuffix}
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div
              role="tablist"
              aria-label={d.filterAria}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F1F3F5] rounded-lg"
            >
              {SECTOR_TABS.map((tab) => {
                const isActive = selectedSector === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedSector(tab)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    {d.sectorLabels[tab]}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={d.searchPlaceholder}
                aria-label={d.searchAria}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F6F7F8] border border-slate-200 rounded-md text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0D5C46] transition-colors"
              />
            </div>
          </div>

          {/* Directory Rows */}
          {filteredResidents.length === 0 ? (
            <div className="py-16 text-center border-b border-slate-200">
              <p className="font-serif text-2xl font-medium text-[#111827] mb-2">{d.emptyTitle}</p>
              <p className="text-sm text-[#4B5563] mb-6">{d.emptyHint}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 text-sm font-medium text-[#111827] border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {d.resetFilters}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border-b border-slate-200">
              {filteredResidents.map((company) => (
                <div
                  key={company.id}
                  className="py-5 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F9FAFB] -mx-3 px-3 rounded-md transition-colors duration-150"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold text-[#111827]">{company.name}</h3>
                      <span className="text-xs text-[#4B5563] tabular-nums">
                        {d.sectorLabels[company.sector]} · {company.location} · {d.memberSince}{' '}
                        {company.joinedYear}
                      </span>
                    </div>
                    <p className="text-sm text-[#4B5563]">{company.specialty}</p>
                  </div>

                  <div className="flex items-center justify-between lg:justify-end gap-6 shrink-0">
                    <div className="text-left lg:text-right">
                      <p className="text-xs text-[#4B5563]">{d.marketsLabel}</p>
                      <p className="text-sm font-medium text-[#111827]">{company.markets}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectResident(company)}
                      className="px-4 py-2 text-xs sm:text-sm font-medium text-[#0D5C46] border border-[#0D5C46]/30 hover:bg-[#0D5C46] hover:text-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {d.cardAction}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
