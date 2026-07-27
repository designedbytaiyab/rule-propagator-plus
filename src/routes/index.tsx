import { createFileRoute } from "@tanstack/react-router";
import React, { useEffect, useMemo, useState } from "react";
import { toast, Toaster } from "sonner";
import {
  Search, Filter, Edit2, Share2, Link2, X, Info, ChevronDown,
  Eye, AlertCircle, AlertTriangle, Loader2,
  Zap, Menu, LayoutGrid, Boxes, BarChart3, FileText, Settings as SettingsIcon,
  MoreVertical, Globe, Clock, Crosshair, Sparkles, Pencil, Send,
  MousePointerClick, ShoppingCart, Package, Play, UserCircle2,
      OctagonAlert, Plus, ArrowUp, ArrowDown, ArrowLeftRight, GripVertical,
      Radio, RefreshCw, Download, Check, ChevronRight, XCircle,
      CheckCircle2, Trash2, ExternalLink, ArrowLeft, ShieldCheck, FileCheck2,
      Users, Tag, SlidersHorizontal, Ban, ZoomIn, ZoomOut, Maximize2,
    } from "lucide-react";
import { useLayoutEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Multilingual Rule Propagation — Unbxd" },
      { name: "description", content: "Prototype: propagate search merchandising rules across sites." },
    ],
  }),
  component: Prototype,
});

const BLUE = "#2E75B6";
const BLUE_BG = "#EEF4FB";
const BORDER = "#E5E7EB";
const TEXT = "#1F2937";
const AMBER_BG = "#FEF7E6";
const AMBER_BORDER = "#F5C66B";
const AMBER_TEXT = "#B45309";

// ---------- Shared chrome ----------
function TopNav() {
  const navItems: { label: string; icon: React.ReactNode }[] = [
    { label: "Overview", icon: <LayoutGrid size={14} /> },
    { label: "Merchandising", icon: <Boxes size={14} /> },
    { label: "Algorithms", icon: <Sparkles size={14} /> },
    { label: "Reports", icon: <BarChart3 size={14} /> },
    { label: "Manage", icon: <SettingsIcon size={14} /> },
  ];
  return (
    <div className="flex items-center justify-between border-b bg-white px-5" style={{ borderColor: BORDER, height: 60 }}>
      <div className="flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2 pr-4 border-r" style={{ borderColor: BORDER, height: 60 }}>
          <div className="flex items-center justify-center" style={{ color: BLUE }}>
            <Zap size={20} fill={BLUE} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[10px] text-[#6B7280] font-medium">Netcore</span>
            <span className="text-[13px] font-bold tracking-wide" style={{ color: TEXT }}>
              UNBXD <span className="font-normal text-[#6B7280]">SEARCH</span>
            </span>
          </div>
          <ChevronDown size={14} className="text-[#9CA3AF]" />
        </div>

        {/* Site selector */}
        <button className="flex items-center gap-2 rounded border px-3 py-1.5 text-[13px] bg-white" style={{ borderColor: BORDER, color: TEXT }}>
          <Menu size={14} className="text-[#6B7280]" />
          <span>stage-columbia-ca - en</span>
          <ChevronDown size={14} className="text-[#9CA3AF]" />
        </button>

        {/* Nav */}
        <nav className="flex items-center gap-1 text-[13px]">
          {navItems.map(n => {
            const active = n.label === "Merchandising";
            const hasCaret = n.label !== "Overview";
            return (
              <a
                key={n.label}
                className={`flex items-center gap-1.5 px-3 py-1.5 cursor-pointer ${active ? "font-semibold" : "text-[#374151] hover:bg-gray-50 rounded"}`}
                style={active ? { color: BLUE, borderBottom: `2px solid ${BLUE}`, height: 60, marginBottom: -1, paddingTop: 20, paddingBottom: 20 } : {}}
              >
                {n.icon}
                {n.label}
                {hasCaret && <ChevronDown size={12} className="opacity-60" />}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded border px-3 py-1.5 text-[13px] bg-white" style={{ borderColor: BORDER, color: TEXT }}>
          Search preview <Play size={12} fill={TEXT} />
        </button>
        <UserCircle2 size={28} className="text-[#9CA3AF]" />
      </div>
    </div>
  );
}

function SubNav({ active = "Promotions" }: { active?: string }) {
  const tabs = ["Promotions", "Banners", "Facets", "Redirects"];
  return (
    <div className="flex items-center gap-3 bg-white border-b px-6 py-3" style={{ borderColor: BORDER }}>
      <span className="text-[14px] font-semibold" style={{ color: TEXT }}>Search :</span>
      <div className="flex items-center gap-2">
        {tabs.map(t => {
          const isActive = t === active;
          return (
            <a key={t}
              className={`text-[13px] px-4 py-1.5 rounded-md cursor-pointer ${isActive ? "font-semibold text-white" : "text-[#374151] hover:bg-gray-50"}`}
              style={isActive ? { background: BLUE } : {}}>
              {t}
            </a>
          );
        })}
      </div>
    </div>
  );
}

function Pill({ text, tone = "grey" }: { text: string; tone?: "grey" | "blue" | "dark" | "green" | "red" | "amber" }) {
  const styles: Record<string, { bg: string; c: string }> = {
    grey: { bg: "#F3F4F6", c: "#4B5563" },
    blue: { bg: BLUE_BG, c: BLUE },
    dark: { bg: "#1F2937", c: "#FFFFFF" },
    green: { bg: "#E7F6EC", c: "#1E7E34" },
    red: { bg: "#FDECEC", c: "#B42318" },
    amber: { bg: "#FEF6E7", c: "#B54708" },
  };
  const s = styles[tone];
  return <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium" style={{ background: s.bg, color: s.c }}>{text}</span>;
}

function ScreenLabel({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-4">
      <div className="flex items-baseline gap-3">
        <span className="text-[11px] font-bold tracking-widest text-white px-2 py-0.5 rounded" style={{ background: BLUE }}>SCREEN {n}</span>
        <h2 className="text-[18px] font-semibold" style={{ color: TEXT }}>{title}</h2>
        <p className="text-[13px] text-[#6B7280]">{desc}</p>
      </div>
    </div>
  );
}

function ScreenFrame({ children, subnav = true }: { children: React.ReactNode; subnav?: boolean }) {
  return (
    <div className="mx-auto max-w-[1440px] border rounded-md bg-white relative" style={{ borderColor: BORDER }}>
      <TopNav />
      {subnav && <SubNav />}
      <main className="bg-[#F7F8FA]">{children}</main>
      {/* Floating agent */}
      <button
        className="absolute right-6 bottom-6 flex items-center gap-2 rounded-full px-5 py-3 text-white text-[13px] font-semibold shadow-lg"
        style={{ background: "linear-gradient(135deg, #6366F1, #8B5CF6)" }}
      >
        <Sparkles size={16} />
        Merchandising Agent
      </button>
    </div>
  );
}

// ---------- Metric tile ----------
function Metric({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2 text-[12px]" style={{ color: "#4B5563" }}>
      <span className="text-[#9CA3AF]">{icon}</span>
      <span className="font-medium" style={{ color: TEXT }}>{value}</span>
    </div>
  );
}

// ---------- SCREEN 1 ----------
type PromoStatus = "Active" | "Upcoming" | "Draft" | "Expired" | "Stopped";
type PropDir = "none" | "source" | "destination" | "both" | "partial";
type Propagation = {
  dir: PropDir;
  toSites?: string[];        // for source / both / partial
  failedSites?: string[];    // for partial
  fromSite?: string;         // for destination / both
  lastPropagated?: string;   // human "2 days ago"
  lastSynced?: string;
  mode?: "Override" | "Skip";
};
type Promo = {
  id: number;
  query: string;
  isGlobal?: boolean;
  globalDesc?: string;
  similar?: string[];
  campaignName: string;
  schedule: string;
  audience: string;
  status: PromoStatus;
  sites: number;
  propagation?: Propagation;
};

const promos: Promo[] = [
  { id: 0, query: "Global Rule", isGlobal: true, globalDesc: "Applied across all searches", campaignName: "All Search Queries", schedule: "Perpetually", audience: "Applied to all users", status: "Active", sites: 1,
    propagation: { dir: "source", toSites: ["us-store", "eu-store", "uk-store"], lastPropagated: "5 days ago", mode: "Override" } },
  { id: 1, query: "rain jacket", similar: ["lightweight rain jacket", "waterproof rain jacket", "rain..."], campaignName: "Rain Jacket Search", schedule: "2025 Aug 11 00:00 (UTC) - onwards", audience: "Applied to all users", status: "Active", sites: 3,
    propagation: { dir: "source", toSites: ["eu-store", "uk-store"], lastPropagated: "2 days ago", mode: "Override" } },
  { id: 2, query: "waterproof boots", similar: ["waterproof hiking boots", "winter waterproof boots"], campaignName: "Rain Shoes/boots", schedule: "2025 Oct 27 08:58 (PDT) - onwards", audience: "Applied to all users", status: "Active", sites: 1,
    propagation: { dir: "destination", fromSite: "us-store", lastSynced: "2 days ago" } },
  { id: 3, query: "fleece", similar: ["fleece jacket", "fleece pullover"], campaignName: "Fleece collection boost", schedule: "2025 Sep 01 00:00 (UTC) - onwards", audience: "Logged-in users", status: "Active", sites: 1,
    propagation: { dir: "both", toSites: ["jp-store"], fromSite: "us-store", lastPropagated: "1 day ago", lastSynced: "3 days ago", mode: "Override" } },
  { id: 6, query: "holiday gifts", similar: ["holiday sale", "gift ideas"], campaignName: "Holiday gifting push", schedule: "Starts 2025 Nov 20 00:00 (UTC)", audience: "Applied to all users", status: "Upcoming", sites: 1 },
  { id: 7, query: "trail runners", similar: ["trail running shoes"], campaignName: "Trail runners draft", schedule: "Not scheduled", audience: "Applied to all users", status: "Draft", sites: 1 },
  { id: 4, query: "snow boots", similar: ["winter boots", "kids snow boots"], campaignName: "Snow boots winter push", schedule: "2024 Dec 01 - 2025 Mar 01 (Ended)", audience: "Applied to all users", status: "Expired", sites: 1 },
  { id: 5, query: "down jacket", similar: ["down puffer", "lightweight down jacket"], campaignName: "Down jacket promo", schedule: "Paused on 2025 Oct 02", audience: "Applied to all users", status: "Stopped", sites: 1,
    propagation: { dir: "partial", toSites: ["Site A"], failedSites: ["Site B"], lastPropagated: "2 days ago", mode: "Override" } },
];

function StatusBadge({ s }: { s: PromoStatus }) {
  const map: Record<PromoStatus, { bg: string; bd: string; c: string }> = {
    Active:   { bg: "#E7F6EC", bd: "#86EFAC", c: "#1E7E34" },
    Upcoming: { bg: "#EFF6FF", bd: "#BFDBFE", c: "#1D4ED8" },
    Draft:    { bg: "#F3F4F6", bd: "#D1D5DB", c: "#4B5563" },
    Expired:  { bg: "#FDECEC", bd: "#FCA5A5", c: "#B42318" },
    Stopped:  { bg: "#FEF6E7", bd: "#FCD34D", c: "#B54708" },
  };
  const v = map[s];
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ background: v.bg, color: v.c, border: `1px solid ${v.bd}` }}>
      {s}
    </div>
  );
}

// Site metadata catalog used by the rich propagation popover
const SITE_META: Record<string, { env: "PROD" | "DEV" | "STG"; lang: string; region: string; label: string }> = {
  "columbia-en-prod": { env: "PROD", lang: "EN", region: "US", label: "columbia-en-prod" },
  "us-store":         { env: "PROD", lang: "EN", region: "US", label: "us-store" },
  "eu-store":         { env: "PROD", lang: "EN", region: "EU", label: "eu-store" },
  "uk-store":         { env: "PROD", lang: "EN", region: "UK", label: "uk-store" },
  "jp-store":         { env: "PROD", lang: "JA", region: "JP", label: "jp-store" },
  "Site A":           { env: "PROD", lang: "EN", region: "US", label: "site-a-prod" },
  "Site B":           { env: "DEV",  lang: "EN", region: "EU", label: "site-b-dev"  },
};
function meta(key?: string) {
  if (!key) return { env: "PROD" as const, lang: "EN", region: "US", label: key ?? "—" };
  return SITE_META[key] ?? { env: "PROD" as const, lang: "EN", region: "US", label: key };
}

function EnvTagSmall({ env }: { env: "PROD" | "DEV" | "STG" }) {
  const map = {
    PROD: { bg: "#E7F6EC", c: "#1E7E34" },
    DEV:  { bg: "#FEF3E2", c: "#B45309" },
    STG:  { bg: "#EEF2FF", c: "#4338CA" },
  }[env];
  return (
    <span className="inline-flex items-center rounded px-1.5 py-[1px] text-[9.5px] font-semibold tracking-wide"
      style={{ background: map.bg, color: map.c }}>{env}</span>
  );
}

function SiteRow({
  siteKey, status, at,
}: { siteKey: string; status?: "Synced" | "Failed" | "Pending"; at?: string }) {
  const m = meta(siteKey);
  const sMap = {
    Synced:  { dot: "#16A34A", c: "#15803D", label: "Synced" },
    Failed:  { dot: "#DC2626", c: "#B91C1C", label: "Failed" },
    Pending: { dot: "#D97706", c: "#B45309", label: "Pending" },
  };
  const s = status ? sMap[status] : null;
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2 min-w-0">
        <Globe size={12} className="text-[#9CA3AF] shrink-0" />
        <span className="text-[12px] font-medium text-[#111827] truncate">{m.label}</span>
        <EnvTagSmall env={m.env} />
        <span className="inline-flex items-center rounded px-1.5 py-[1px] text-[9.5px] font-medium bg-[#F3F4F6] text-[#4B5563]">
          {m.lang} · {m.region}
        </span>
      </div>
      {s && (
        <div className="flex items-center gap-1.5 shrink-0 pl-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
          <span className="text-[10.5px] font-medium" style={{ color: s.c }}>{s.label}</span>
          {at && <span className="text-[10.5px] text-[#9CA3AF]">· {at}</span>}
        </div>
      )}
    </div>
  );
}

function PropagationCard({
  variant, thisSiteKey, sites, mode, lastAt, headerNote,
}: {
  variant: "source" | "destination" | "partial";
  thisSiteKey: string;
  sites: { key: string; status?: "Synced" | "Failed" | "Pending"; at?: string }[];
  mode?: string;
  lastAt?: string;
  headerNote?: string;
}) {
  const head = {
    source:      { bg: "#E7F6EC", c: "#15803D", icon: <ArrowUp size={14} strokeWidth={2.5} />, title: "SOURCE SITE",     sub: "This rule is propagated from here to other sites" },
    destination: { bg: "#E6EFFB", c: "#1D4ED8", icon: <ArrowDown size={14} strokeWidth={2.5} />, title: "RECEIVER SITE", sub: "This rule was received from another site" },
    partial:     { bg: "#FEF3E2", c: "#B45309", icon: <AlertTriangle size={14} strokeWidth={2.5} />, title: "PARTIAL PROPAGATION", sub: "Some destination sites failed to sync" },
  }[variant];
  const sectionLabel = variant === "destination" ? "Received from" : "Propagates to";
  return (
    <div className="w-[360px] rounded-lg bg-white border border-[#E5E7EB] shadow-[0_12px_32px_-8px_rgba(17,24,39,0.18)] overflow-hidden text-left">
      {/* Header */}
      <div className="flex items-start gap-2.5 px-4 pt-3.5 pb-3">
        <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: head.bg, color: head.c }}>
          {head.icon}
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-[0.06em]" style={{ color: head.c }}>{head.title}</div>
          <div className="text-[11.5px] text-[#6B7280] leading-snug mt-0.5">{headerNote ?? head.sub}</div>
        </div>
      </div>

      {/* This site */}
      <div className="px-4">
        <div className="text-[10.5px] font-semibold tracking-wide text-[#6B7280] uppercase mb-1">This site</div>
        <SiteRow siteKey={thisSiteKey} />
      </div>

      <div className="mx-4 my-2 border-t border-dashed border-[#E5E7EB]" />

      {/* Sites list */}
      <div className="px-4 pb-2">
        <div className="flex items-center justify-between mb-1">
          <div className="text-[10.5px] font-semibold tracking-wide text-[#6B7280] uppercase">
            {sectionLabel} <span className="text-[#9CA3AF] normal-case font-medium">({sites.length})</span>
          </div>
          {lastAt && (
            <span className="inline-flex items-center gap-1 text-[10.5px] text-[#6B7280]">
              <Clock size={10} /> {lastAt}
            </span>
          )}
        </div>
        <div className="divide-y divide-[#F1F2F4]">
          {sites.map(s => <SiteRow key={s.key} siteKey={s.key} status={s.status} at={s.at} />)}
        </div>
      </div>

      {/* Footer meta */}
      {(mode || lastAt) && (
        <div className="border-t border-[#F1F2F4] bg-[#FAFBFC] px-4 py-2 flex items-center justify-between text-[10.5px] text-[#6B7280]">
          {mode ? <span>Mode: <span className="font-medium text-[#374151]">{mode}</span></span> : <span />}
          {lastAt && <span>Last activity: <span className="font-medium text-[#374151]">{lastAt}</span></span>}
        </div>
      )}
    </div>
  );
}

function PropPill({
  tone, icon, label, popover, placement = "bottom",
}: { tone: "green" | "blue" | "amber" | "teal"; icon: React.ReactNode; label: string; popover: React.ReactNode; placement?: "bottom" | "top" }) {
  const palette = {
    green: { bg: "#ECFDF3", bd: "#A7F3D0", c: "#067647" },
    blue:  { bg: "#EFF6FF", bd: "#BFDBFE", c: "#1D4ED8" },
    amber: { bg: "#FEF6E7", bd: "#FCD34D", c: "#B54708" },
    teal:  { bg: "#F0FDFA", bd: "#99F6E4", c: "#0F766E" },
  }[tone];
  const posCls = placement === "top" ? "bottom-full mb-2" : "top-full mt-2";
  return (
    <div className="relative group inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium cursor-default"
      style={{ background: palette.bg, color: palette.c, border: `1px solid ${palette.bd}` }}>
      {icon}{label}
      <div className={`absolute left-0 ${posCls} z-50 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity`}>
        {popover}
      </div>
    </div>
  );
}

function PropagationBadges({ p, thisSiteKey = "columbia-en-prod" }: { p?: Propagation; thisSiteKey?: string }) {
  if (!p || p.dir === "none") return null;
  const up = <ArrowUp size={10} strokeWidth={2.5} />;
  const down = <ArrowDown size={10} strokeWidth={2.5} />;

  const sourceCard = (
    <PropagationCard
      variant="source"
      thisSiteKey={thisSiteKey}
      sites={(p.toSites ?? []).map(k => ({ key: k, status: "Synced", at: p.lastPropagated }))}
      mode={p.mode}
      lastAt={p.lastPropagated}
    />
  );
  const destCard = (
    <PropagationCard
      variant="destination"
      thisSiteKey={thisSiteKey}
      sites={p.fromSite ? [{ key: p.fromSite, status: "Synced", at: p.lastSynced }] : []}
      lastAt={p.lastSynced}
    />
  );

  if (p.dir === "source") {
    return <PropPill tone="green" icon={up} label="Source site" popover={sourceCard} />;
  }
  if (p.dir === "destination") {
    return <PropPill tone="blue" icon={down} label="Receiver site" popover={destCard} />;
  }
  if (p.dir === "both") {
    const bothCard = (
      <div className="flex flex-row gap-3">
        <PropagationCard
          variant="source"
          thisSiteKey={thisSiteKey}
          sites={(p.toSites ?? []).map(k => ({ key: k, status: "Synced" as const, at: p.lastPropagated }))}
          mode={p.mode}
          lastAt={p.lastPropagated}
        />
        <PropagationCard
          variant="destination"
          thisSiteKey={thisSiteKey}
          sites={p.fromSite ? [{ key: p.fromSite, status: "Synced" as const, at: p.lastSynced }] : []}
          lastAt={p.lastSynced}
        />
      </div>
    );
    return (
      <PropPill
        tone="teal"
        icon={<><ArrowUp size={10} strokeWidth={2.5} /><ArrowDown size={10} strokeWidth={2.5} /></>}
        label="Both"
        popover={bothCard}
      />
    );
  }
  // partial
  const partialCard = (
    <PropagationCard
      variant="partial"
      thisSiteKey={thisSiteKey}
      sites={[
        ...((p.toSites ?? []).map(k => ({ key: k, status: "Synced" as const, at: p.lastPropagated }))),
        ...((p.failedSites ?? []).map(k => ({ key: k, status: "Failed" as const, at: p.lastPropagated }))),
      ]}
      mode={p.mode}
      lastAt={p.lastPropagated}
    />
  );
  return (
    <PropPill tone="amber"
      icon={<><ArrowUp size={10} strokeWidth={2.5} /><AlertTriangle size={10} strokeWidth={2.5} /></>}
      label="Partial sync"
      popover={partialCard} />
  );
}


function PromoRow({ p, selected, onToggle, onPropagate }: { p: Promo; selected: boolean; onToggle: () => void; onPropagate: (id: number) => void }) {
  const [queryMenu, setQueryMenu] = useState(false);
  const [actionMenu, setActionMenu] = useState(false);
  return (
    <div className={`grid border-t transition-colors ${selected ? "bg-[#F4F8FC]" : ""}`} style={{ gridTemplateColumns: "44px 1.1fr 1.4fr 1.3fr 60px", borderColor: BORDER }}>

      {/* Checkbox col */}
      <div className="flex items-start justify-center pt-6">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          disabled={p.status === "Expired"}
          title={p.status === "Expired" ? "Expired rules cannot be propagated." : undefined}
          className={`h-4 w-4 accent-[#2E75B6] ${p.status === "Expired" ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`}
        />
      </div>

      {/* Query col */}
      <div className="p-5 border-r border-l" style={{ borderColor: BORDER }}>
        {p.isGlobal ? (
          <>
            <div className="flex items-center gap-2 text-[15px] font-semibold" style={{ color: BLUE }}>
              <Globe size={16} /> Global Rule
            </div>
            <div className="text-[12px] text-[#6B7280] mt-2">{p.globalDesc}</div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <div className="text-[15px] font-semibold" style={{ color: TEXT }}>{p.query}</div>
              <div className="relative">
                <button onClick={() => setQueryMenu(o => !o)}><MoreVertical size={16} className="text-[#9CA3AF]" /></button>
                {queryMenu && (
                  <>
                    <div className="fixed inset-0 z-[40]" onClick={() => setQueryMenu(false)} />
                    <div className="absolute right-0 mt-1 z-[50] bg-white rounded-md shadow-lg border min-w-[200px] py-1" style={{ borderColor: BORDER }}>
                      <button className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-left hover:bg-[#F4F8FC]" style={{ color: TEXT }}>
                        <Plus size={14} className="text-[#6B7280]" /> Add another campaign
                      </button>
                      <button
                        className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-left hover:bg-[#F4F8FC]"
                        style={{ color: TEXT }}
                        onClick={() => { setQueryMenu(false); onPropagate(p.id); }}
                      >
                        <Send size={14} style={{ color: BLUE }} /> Propagate to sites
                      </button>
                    </div>
                  </>
                )}
              </div>

            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[12px]" style={{ color: BLUE }}>
              <Sparkles size={12} />
              <span>Add more AI suggested similar queries</span>
              <Pencil size={11} />
            </div>
            {p.similar && (
              <div className="mt-2 inline-flex items-start justify-between gap-3 rounded border px-3 py-2 max-w-full" style={{ borderColor: BORDER, background: "#FAFBFC" }}>
                <span className="text-[12px] text-[#4B5563] leading-snug line-clamp-2">{p.similar.join(", ")}</span>
                <a className="text-[12px] font-semibold whitespace-nowrap cursor-pointer" style={{ color: BLUE }}>See All ({p.similar.length + 3})</a>
              </div>
            )}
          </>
        )}
      </div>

      {/* Campaign Details */}
      <div className="p-5 border-r" style={{ borderColor: BORDER }}>
        <div className="text-[14px] font-semibold" style={{ color: TEXT }}>{p.campaignName}</div>
        <div className="mt-3 flex items-center gap-2 text-[12px] text-[#6B7280]">
          <Clock size={13} className="text-[#9CA3AF]" /> {p.schedule}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[12px] text-[#6B7280]">
          <Crosshair size={13} className="text-[#9CA3AF]" /> {p.audience}
        </div>
        <div className="mt-3 flex items-center gap-2 flex-wrap"><StatusBadge s={p.status} /><PropagationBadges p={p.propagation} /></div>
      </div>

      {/* Performance */}
      <div className="p-5 border-r flex items-center" style={{ borderColor: BORDER }}>
        <div className="flex items-center gap-1 rounded bg-[#F7F8FA] border w-full" style={{ borderColor: BORDER }}>
          <Metric icon={<Search size={13} />} value="0" />
          <Metric icon={<MousePointerClick size={13} />} value="0 %" />
          <Metric icon={<ShoppingCart size={13} />} value="0 %" />
          <Metric icon={<Package size={13} />} value="0 %" />
        </div>
      </div>

      {/* Actions */}
      <div className="p-5 flex items-start justify-center gap-2 text-[#6B7280]">
        {!p.isGlobal && <Eye size={15} className="cursor-pointer" />}
        <Edit2 size={15} className="cursor-pointer" />
        {!p.isGlobal && (
          <div className="relative">
            <MoreVertical size={15} className="cursor-pointer" onClick={() => setActionMenu(o => !o)} />
            {actionMenu && (
              <>
                <div className="fixed inset-0 z-[40]" onClick={() => setActionMenu(false)} />
                <div className="absolute right-0 mt-1 z-[50] bg-white rounded-md shadow-lg border min-w-[180px] py-1" style={{ borderColor: BORDER }}>
                  <button
                    className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-left hover:bg-[#F4F8FC]"
                    style={{ color: TEXT }}
                    onClick={() => { setActionMenu(false); onPropagate(p.id); }}
                  >
                    <Send size={14} style={{ color: BLUE }} /> Propagate to sites
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

    </div>
  );
}

// Site groups (single dropdown alternative)
const siteGroups = [
  { key: "eu", label: "EU sites (7)" },
  { key: "na", label: "North America sites (3)" },
  { key: "apac", label: "APAC sites (2)" },
];

function BlockedPropagationModal({
  open, onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" style={{ background: "rgba(15,23,42,0.55)" }}>
      <div className="bg-white rounded-md shadow-2xl w-[420px] max-w-[90%] p-6 text-center" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-center mb-3">
          <div className="rounded-full p-2.5" style={{ background: "#FEF3C7" }}>
            <OctagonAlert size={28} style={{ color: "#D97706" }} />
          </div>
        </div>
        <h3 className="text-[16px] font-semibold mb-1" style={{ color: TEXT }}>Propagation already running</h3>
        <p className="text-[13px] text-[#6B7280] leading-relaxed">
          One propagation is currently in progress. You can't start another one until it completes.
        </p>
        <button
          className="mt-5 rounded text-white text-[13px] font-semibold px-5 py-2.5"
          style={{ background: BLUE }}
          onClick={onClose}
        >
          Got it
        </button>
      </div>
    </div>
  );
}

type ConflictMode = "override" | "skip";
type FlowStep = "config" | "depcheck" | "review";

export type FlowConfig = {
  selectedIds: number[];
  dest: string[];
  group: string;
  mode: ConflictMode;
};

// ---- Step 2 mock data (dependency check per destination site) ----
type DepAction = "none" | "include" | "use-existing" | "replace" | "excluded";
type DepItem = {
  id: string;
  kind: "missing" | "conflict" | "flag-missing" | "attr-absent" | "type-mismatch";
  name: string;
  detail: string;
  affects: number;
  action?: DepAction;
};
type DepTab = { items: DepItem[]; empty?: string };
type DepSite = {
  key: string;
  sitekey: string;
  label: string;
  env: "PROD" | "DEV";
  reviewed?: boolean;
  excluded?: boolean;
  tabs: { promotions: DepTab; collections: DepTab; segments: DepTab; fields: DepTab };
};

const initialDepSites = (dests: string[]): DepSite[] => {
  const base: DepSite[] = [
    {
      key: "fr-store", sitekey: "ss-prod-5678", label: "Sitekey 2 · fr-store", env: "PROD",
      tabs: {
        promotions: { items: [], empty: "No dependencies — all 20 rules are new to this site. Good to go." },
        collections: { items: [
          { id: "c1", kind: "missing", name: "summer-sale", detail: "not found on this site", affects: 3 },
          { id: "c2", kind: "conflict", name: "clearance", detail: "same name exists here — products may differ from your source collection", affects: 2 },
        ]},
        segments: { items: [
          { id: "s1", kind: "missing", name: "VIP Customers", detail: "not found on this site", affects: 1 },
        ]},
        fields: { items: [
          { id: "f1", kind: "flag-missing", name: "v_ring", detail: "not merchandisable on this site — used for boosting", affects: 2 },
        ]},
      },
    },
    {
      key: "de-store", sitekey: "ss-prod-9012", label: "Sitekey 5 · de-store", env: "PROD",
      tabs: {
        promotions: { items: [], empty: "No dependencies — all 20 rules are new to this site. Good to go." },
        collections: { items: [] },
        segments: { items: [] },
        fields: { items: [
          { id: "f2", kind: "attr-absent", name: "v_ring", detail: "attribute not found in destination catalog", affects: 2 },
          { id: "f3", kind: "type-mismatch", name: "brand_facet", detail: "field type mismatch (source: path, destination: text)", affects: 1 },
        ]},
      },
    },
    {
      key: "ca-store", sitekey: "ss-prod-3344", label: "Sitekey 8 · ca-store", env: "PROD",
      tabs: {
        promotions: { items: [], empty: "No dependencies — all 20 rules are new to this site. Good to go." },
        collections: { items: [] },
        segments: { items: [] },
        fields: { items: [] },
      },
    },
  ];
  // If real dests were picked, tag the first site key visually
  if (dests.length) base[0].sitekey = dests[0];
  return base;
};

type DepTabKey = "promotions" | "collections" | "segments" | "fields";
const TAB_ORDER: DepTabKey[] = ["promotions", "collections", "segments", "fields"];
const TAB_LABEL: Record<DepTabKey, string> = {
  promotions: "Promotions",
  collections: "Collections",
  segments: "Segments",
  fields: "Field properties",
};

function tabIssueCount(t: DepTab) {
  return t.items.filter(i => !i.action || (i.action !== "include" && i.action !== "use-existing" && i.action !== "replace" && i.action !== "excluded")).length;
}

function siteStatus(s: DepSite): "resolved" | "review" | "yet" {
  if (s.excluded) return "resolved";
  const total = TAB_ORDER.reduce((n, k) => n + tabIssueCount(s.tabs[k]), 0);
  if (total === 0 && s.reviewed) return "resolved";
  if (total === 0) return "resolved";
  return s.reviewed ? "review" : "yet";
}

// ---------- Stepper header ----------
function StepperHeader({ step }: { step: FlowStep }) {
  const steps: { k: FlowStep; label: string }[] = [
    { k: "config", label: "Select destination" },
    { k: "depcheck", label: "Dependency check" },
    { k: "review", label: "Review & run" },
  ];
  const idx = steps.findIndex(s => s.k === step);
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => {
        const active = i === idx;
        const done = i < idx;
        return (
          <React.Fragment key={s.k}>
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center rounded-full text-[11px] font-semibold"
                style={{
                  width: 22, height: 22,
                  background: done ? "#137333" : active ? BLUE : "#E5E7EB",
                  color: done || active ? "#fff" : "#6B7280",
                }}>
                {done ? <Check size={12} /> : i + 1}
              </div>
              <div className="text-[12px]" style={{ color: active ? TEXT : "#6B7280", fontWeight: active ? 600 : 500 }}>
                Step {i + 1} — {s.label}
              </div>
            </div>
            {i < steps.length - 1 && <ChevronRight size={14} className="text-[#9CA3AF]" />}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ---------- Main flow component ----------
function PropagationFlow({
  open, onClose, selectedIds, onStartJob, onPartialStart, onConfirm, initial,
}: {
  open: boolean;
  onClose: () => void;
  selectedIds: number[];
  onStartJob: (cfg: FlowConfig, sites: string[]) => void;
  onPartialStart: (cfg: FlowConfig, sites: string[]) => void;
  onConfirm?: (cfg: FlowConfig) => void;
  initial?: Partial<FlowConfig> & { resume?: boolean };
}) {
  const [step, setStep] = useState<FlowStep>("config");
  const [pickedSites, setPickedSites] = useState<string[]>(initial?.dest ?? []);
  const [pickedGroup, setPickedGroup] = useState<string>(initial?.group ?? "");
  const [mode, setMode] = useState<ConflictMode>(initial?.mode ?? "skip");
  const [sitesOpen, setSitesOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [depSites, setDepSites] = useState<DepSite[]>([]);
  const [openSite, setOpenSite] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Record<string, DepTabKey>>({});

  useEffect(() => {
    if (open) {
      setStep("config");
      setPickedSites(initial?.dest ?? []);
      setPickedGroup(initial?.group ?? "");
      setMode(initial?.mode ?? "skip");
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const allSitesSelected = pickedSites.length === targetSites.length && targetSites.length > 0;
  const togglePickSite = (k: string) =>
    setPickedSites(s => s.includes(k) ? s.filter(x => x !== k) : [...s, k]);
  const toggleAllSites = () =>
    setPickedSites(s => s.length === targetSites.length ? [] : targetSites.map(t => t.key));

  const SOURCE_SITE = "stage-columbia-ca";
  const destsPicked = pickedSites.length > 0 || !!pickedGroup;
  const sourceEqDest = pickedSites.includes(SOURCE_SITE);
  const crossEnvWarning = pickedSites.some(k => targetSites.find(t => t.key === k)?.env === "DEV");

  const cfg: FlowConfig = { selectedIds, dest: pickedSites, group: pickedGroup, mode };

  const goDepCheck = () => {
    const sites = initialDepSites(pickedSites);
    setDepSites(sites);
    setOpenSite(sites[0]?.key ?? null);
    setActiveTab(Object.fromEntries(sites.map(s => [s.key, "promotions"])) as Record<string, DepTabKey>);
    setStep("depcheck");
  };

  const setItemAction = (siteKey: string, tab: DepTabKey, itemId: string, action: DepAction) => {
    setDepSites(prev => prev.map(s => s.key !== siteKey ? s : {
      ...s,
      tabs: {
        ...s.tabs,
        [tab]: {
          ...s.tabs[tab],
          items: s.tabs[tab].items.map(i => i.id === itemId ? { ...i, action } : i),
        },
      },
    }));
  };

  const markSiteReviewed = (siteKey: string) =>
    setDepSites(prev => prev.map(s => s.key === siteKey ? { ...s, reviewed: true } : s));

  const excludeSite = (siteKey: string) =>
    setDepSites(prev => prev.map(s => s.key === siteKey ? { ...s, excluded: true, reviewed: true } : s));

  const reviewedCount = depSites.filter(s => siteStatus(s) === "resolved" || s.reviewed).length;
  const readySites = depSites.filter(s => !s.excluded && siteStatus(s) === "resolved").map(s => s.key);
  const deferredSites = depSites.filter(s => !s.excluded && siteStatus(s) !== "resolved").map(s => s.key);
  const excludedSites = depSites.filter(s => s.excluded).map(s => s.key);

  const hasIncludes = depSites.some(s => TAB_ORDER.some(k =>
    s.tabs[k].items.some(i => i.action === "include" || i.action === "replace")));
  const hasAcknowledged = depSites.some(s => TAB_ORDER.some(k =>
    s.tabs[k].items.some(i => i.action === "use-existing" || i.action === "excluded")));

  // ---------- STEP 1 ----------
  const renderConfig = () => (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-10" style={{ background: "rgba(15,23,42,0.55)" }}>
      <div className="bg-white rounded-md shadow-2xl w-[680px] max-w-[95%]" onClick={e => e.stopPropagation()}>
        <div className="border-b px-6 pt-5 pb-4" style={{ borderColor: BORDER }}>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[18px] font-semibold" style={{ color: TEXT }}>Propagate rules</h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">
                {selectedIds.length} rule{selectedIds.length === 1 ? "" : "s"} selected · Promotions · Search
              </p>
            </div>
            <X size={18} className="text-[#6B7280] cursor-pointer" onClick={onClose} />
          </div>
          <div className="mt-4"><StepperHeader step="config" /></div>
        </div>

        <div className="px-6 py-5 space-y-5 max-h-[62vh] overflow-y-auto">
          <div className="rounded border p-4" style={{ borderColor: BORDER }}>
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[#6B7280] mb-3">Select destination</div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[13px] font-semibold" style={{ color: TEXT }}>Select Sites</span>
              <span className="text-[12px] text-[#6B7280]">Pick target sites</span>
            </div>
            <div className="relative">
              <button className="w-full rounded border bg-white px-3 py-2 text-left text-[13px] flex items-center justify-between" style={{ borderColor: BORDER, color: TEXT }}
                onClick={(e) => { e.stopPropagation(); setSitesOpen(o => !o); setGroupOpen(false); }}>
                <span className="truncate">
                  {pickedSites.length === 0 ? <span className="text-[#9CA3AF]">Select sites…</span> : allSitesSelected ? "All sites selected" : `${pickedSites.length} site${pickedSites.length === 1 ? "" : "s"} selected`}
                </span>
                <ChevronDown size={14} className="text-[#9CA3AF]" />
              </button>
              {sitesOpen && (
                <div className="absolute z-10 mt-1 w-full rounded border bg-white shadow-lg max-h-72 overflow-auto" style={{ borderColor: BORDER }}>
                  <label className="flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-gray-50 cursor-pointer border-b" style={{ borderColor: BORDER }}>
                    <input type="checkbox" checked={allSitesSelected} onChange={toggleAllSites} className="accent-[#2E75B6]" />
                    <span className="flex-1 font-medium" style={{ color: TEXT }}>All sites</span>
                    <span className="text-[11px] text-[#9CA3AF]">{targetSites.length} sites</span>
                  </label>
                  {targetSites.map(s => (
                    <label key={s.key} className="flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" checked={pickedSites.includes(s.key)} onChange={() => togglePickSite(s.key)} className="accent-[#2E75B6]" />
                      <span className="flex-1" style={{ color: TEXT }}>{s.key}</span>
                      <EnvTagSmall env={s.env} />
                      <Pill text={s.lang} />
                    </label>
                  ))}
                </div>
              )}
              {pickedSites.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {pickedSites.map(k => (
                    <span key={k} className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px]" style={{ background: BLUE_BG, color: BLUE }}>
                      {k}
                      <X size={11} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); togglePickSite(k); }} />
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px" style={{ background: BORDER }} />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">OR</span>
              <div className="flex-1 h-px" style={{ background: BORDER }} />
            </div>

            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[13px] font-semibold" style={{ color: TEXT }}>Select Site Group</span>
                <span className="text-[12px] text-[#6B7280]">Pick a group to propagate to</span>
              </div>
              <button className="w-full rounded border bg-white px-3 py-2 text-left text-[13px] flex items-center justify-between" style={{ borderColor: BORDER, color: TEXT }}
                onClick={(e) => { e.stopPropagation(); setGroupOpen(o => !o); setSitesOpen(false); }}>
                <span className="truncate">
                  {pickedGroup ? siteGroups.find(g => g.key === pickedGroup)?.label : <span className="text-[#9CA3AF]">Select site group…</span>}
                </span>
                <ChevronDown size={14} className="text-[#9CA3AF]" />
              </button>
              {groupOpen && (
                <div className="absolute z-10 mt-1 w-full rounded border bg-white shadow-lg max-h-72 overflow-auto" style={{ borderColor: BORDER }}>
                  {siteGroups.map(g => (
                    <div key={g.key} className={`flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-gray-50 cursor-pointer ${pickedGroup === g.key ? "bg-[#F4F8FC]" : ""}`}
                      onClick={() => { setPickedGroup(g.key); setGroupOpen(false); }}>
                      <span className="flex-1" style={{ color: TEXT }}>{g.label}</span>
                      {pickedGroup === g.key && <div className="w-1.5 h-1.5 rounded-full" style={{ background: BLUE }} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Conflict resolution */}
          <div className="rounded border p-4" style={{ borderColor: BORDER }}>
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[#6B7280] mb-3">Conflict resolution</div>
            <div className="grid grid-cols-1 gap-2.5">
              <label className={`flex items-start gap-2.5 rounded border p-3 cursor-pointer ${mode === "override" ? "bg-[#F4F8FC]" : ""}`} style={{ borderColor: mode === "override" ? BLUE : BORDER }}>
                <input type="radio" checked={mode === "override"} onChange={() => setMode("override")} className="accent-[#2E75B6] mt-0.5" />
                <div>
                  <div className="text-[13px] font-semibold" style={{ color: TEXT }}>Override</div>
                  <div className="text-[11.5px] text-[#6B7280] mt-0.5">Replaces the existing rules on the destination site with your source rules.</div>
                </div>
              </label>
              <label className={`flex items-start gap-2.5 rounded border p-3 cursor-pointer ${mode === "skip" ? "bg-[#F4F8FC]" : ""}`} style={{ borderColor: mode === "skip" ? BLUE : BORDER }}>
                <input type="radio" checked={mode === "skip"} onChange={() => setMode("skip")} className="accent-[#2E75B6] mt-0.5" />
                <div>
                  <div className="text-[13px] font-semibold" style={{ color: TEXT }}>Skip <span className="text-[10.5px] font-normal text-[#6B7280] ml-1">(default)</span></div>
                  <div className="text-[11.5px] text-[#6B7280] mt-0.5">Leaves existing rules untouched; only adds rules that don't exist on the destination.</div>
                </div>
              </label>
            </div>
          </div>

          {sourceEqDest && (
            <div className="flex items-start gap-2 rounded border p-2.5" style={{ borderColor: "#FCA5A5", background: "#FEF2F2" }}>
              <XCircle size={14} style={{ color: "#B42318" }} className="mt-0.5 shrink-0" />
              <div className="text-[12px] leading-snug" style={{ color: "#7F1D1D" }}>
                <b>Source and destination cannot be the same site.</b> Remove <code>{SOURCE_SITE}</code> from the destination.
              </div>
            </div>
          )}
          {crossEnvWarning && !sourceEqDest && (
            <div className="flex items-start gap-2 rounded border p-2.5" style={{ borderColor: AMBER_BORDER, background: AMBER_BG }}>
              <AlertTriangle size={14} style={{ color: AMBER_TEXT }} className="mt-0.5 shrink-0" />
              <div className="text-[12px] leading-snug" style={{ color: AMBER_TEXT }}>
                <b>You are propagating from a PROD site to a DEV site.</b> Please confirm.
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t px-6 py-4" style={{ borderColor: BORDER }}>
          <button className="text-[13px] text-[#6B7280] hover:text-[#374151]" onClick={onClose}>Cancel</button>
          <button disabled={!destsPicked || sourceEqDest}
            className="rounded text-white text-[13px] font-semibold inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: BLUE, padding: "10px 20px" }}
            onClick={() => (onConfirm ? onConfirm(cfg) : goDepCheck())}>
            Run {selectedIds.length} propagation <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  // ---------- STEP 2 (full-screen) ----------
  const renderDepCheck = () => {
    const includingCollections = depSites.reduce((n, s) => n + s.tabs.collections.items.filter(i => i.action === "include" || i.action === "replace").length, 0);
    const includingSegments = depSites.reduce((n, s) => n + s.tabs.segments.items.filter(i => i.action === "include" || i.action === "replace").length, 0);
    const includingFields = depSites.reduce((n, s) => n + s.tabs.fields.items.filter(i => i.action === "include").length, 0);

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F8FA]">
        {/* Top bar */}
        <div className="bg-white border-b px-8 py-5 sticky top-0 z-10" style={{ borderColor: BORDER }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-[18px] font-semibold" style={{ color: TEXT }}>Step 2 of 3 — Dependency check</h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">
                Review dependencies per destination site before propagating {selectedIds.length || 20} rules
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11.5px] font-medium"
                style={{ borderColor: BORDER, background: "#F9FAFB", color: "#374151" }}>
                {reviewedCount} of {depSites.length} sites reviewed
              </span>
              <button
                className="text-[12px] font-medium text-[#6B7280] hover:text-[#374151]"
                title="Rules with missing dependencies will fail and be reported"
                onClick={() => onStartJob(cfg, depSites.map(s => s.key))}>
                Skip dependency check
              </button>
              <X size={18} className="text-[#6B7280] cursor-pointer" onClick={onClose} />
            </div>
          </div>
          <StepperHeader step="depcheck" />
        </div>

        {/* Accordion of sites */}
        <div className="px-8 py-6 space-y-3 pb-32 max-w-[1180px] mx-auto">
          {depSites.map(s => {
            const status = siteStatus(s);
            const isOpen = openSite === s.key;
            const tab: DepTabKey = activeTab[s.key] ?? "promotions";
            const issueTotal = TAB_ORDER.reduce((n, k) => n + tabIssueCount(s.tabs[k]), 0);
            return (
              <div key={s.key} className="rounded border bg-white" style={{ borderColor: BORDER }}>
                <div className="flex items-center gap-3 px-4 py-3 cursor-pointer" onClick={() => setOpenSite(isOpen ? null : s.key)}>
                  <ChevronDown size={16} className="text-[#6B7280]" style={{ transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "transform 150ms" }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold" style={{ color: TEXT }}>{s.label}</div>
                    <div className="text-[11.5px] text-[#6B7280]">{s.sitekey}</div>
                  </div>
                  <EnvTagSmall env={s.env} />
                  {s.excluded ? (
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{ color: "#6B7280" }}>
                      <X size={12} /> Site excluded
                    </span>
                  ) : status === "resolved" ? (
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{ color: "#137333" }}>
                      <Check size={12} /> Resolved
                    </span>
                  ) : status === "review" ? (
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{ color: AMBER_TEXT }}>
                      <AlertTriangle size={12} /> {issueTotal} item{issueTotal === 1 ? "" : "s"} to review
                    </span>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6B7280]">
                        <div className="w-2 h-2 rounded-full border" style={{ borderColor: "#9CA3AF" }} /> Yet to review
                      </span>
                      <button className="text-[11.5px] font-medium ml-2" style={{ color: BLUE }} onClick={(e) => { e.stopPropagation(); excludeSite(s.key); }}>
                        Exclude site
                      </button>
                    </>
                  )}
                </div>

                {isOpen && !s.excluded && (
                  <div className="border-t" style={{ borderColor: BORDER }}>
                    {/* Tab bar */}
                    <div className="flex items-center justify-between border-b px-4" style={{ borderColor: BORDER, background: "#FAFBFC" }}>
                      <div className="flex items-center">
                        {TAB_ORDER.map(k => {
                          const active = tab === k;
                          const issues = tabIssueCount(s.tabs[k]);
                          return (
                            <button key={k} onClick={() => setActiveTab(a => ({ ...a, [s.key]: k }))}
                              className="px-3 py-2.5 text-[12.5px] inline-flex items-center gap-1.5 border-b-2"
                              style={{ borderColor: active ? BLUE : "transparent", color: active ? BLUE : "#374151", fontWeight: active ? 600 : 500 }}>
                              <span className="rounded-full inline-block" style={{ width: 7, height: 7, background: issues > 0 ? AMBER_TEXT : "#137333" }} />
                              {TAB_LABEL[k]}
                              {issues > 0 && <span className="text-[10px]" style={{ color: AMBER_TEXT }}>{issues}</span>}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1 rounded hover:bg-white border" style={{ borderColor: BORDER }}
                          onClick={() => { const i = TAB_ORDER.indexOf(tab); setActiveTab(a => ({ ...a, [s.key]: TAB_ORDER[(i - 1 + TAB_ORDER.length) % TAB_ORDER.length] })); }}>
                          <ChevronRight size={12} className="text-[#6B7280]" style={{ transform: "rotate(180deg)" }} />
                        </button>
                        <button className="p-1 rounded hover:bg-white border" style={{ borderColor: BORDER }}
                          onClick={() => { const i = TAB_ORDER.indexOf(tab); setActiveTab(a => ({ ...a, [s.key]: TAB_ORDER[(i + 1) % TAB_ORDER.length] })); }}>
                          <ChevronRight size={12} className="text-[#6B7280]" />
                        </button>
                      </div>
                    </div>

                    <div className="px-4 py-4">
                      {renderDepTab(s.key, tab, s.tabs[tab], mode, setItemAction)}
                    </div>

                    <div className="flex items-center justify-end gap-2 px-4 pb-4">
                      <button className="text-[12px] font-medium" style={{ color: BLUE }} onClick={() => markSiteReviewed(s.key)}>
                        Mark site as reviewed →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky footer */}
        <div className="fixed left-0 right-0 bottom-0 border-t bg-white px-8 py-3 flex items-center justify-between gap-4 z-20" style={{ borderColor: BORDER }}>
          <div className="text-[12px] text-[#374151]">
            Including: <b>{includingCollections}</b> collection{includingCollections === 1 ? "" : "s"}, <b>{includingSegments}</b> segment{includingSegments === 1 ? "" : "s"}, <b>{includingFields}</b> field propert{includingFields === 1 ? "y" : "ies"}
            <span className="mx-2 text-[#9CA3AF]">·</span>
            {selectedIds.length || 20} rules → {depSites.length - excludedSites.length} sites
            <span className="mx-2 text-[#9CA3AF]">·</span>
            Mode: <b style={{ textTransform: "capitalize" }}>{mode}</b>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-[13px] text-[#6B7280] inline-flex items-center gap-1" onClick={() => setStep("config")}>
              <ArrowLeft size={13} /> Back
            </button>
            {readySites.length > 0 && deferredSites.length > 0 && (
              <button className="rounded border text-[13px] font-medium px-3 py-2" style={{ borderColor: BLUE, color: BLUE }}
                onClick={() => onPartialStart(cfg, readySites)}>
                Propagate reviewed sites now ({readySites.length})
              </button>
            )}
            <button className="rounded text-white text-[13px] font-semibold px-4 py-2 inline-flex items-center gap-2"
              style={{ background: BLUE }}
              onClick={() => setStep("review")}>
              Continue to review <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ---------- STEP 3 (full-screen) ----------
  const renderReview = () => {
    const clean = !hasIncludes && !hasAcknowledged && excludedSites.length === 0;
    const shownReady = readySites.slice(0, 3);
    const extraReady = readySites.length - shownReady.length;
    const runSites = readySites.length ? readySites : depSites.filter(s => !s.excluded).map(s => s.key);

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F8FA]">
        <div className="bg-white border-b px-8 py-5" style={{ borderColor: BORDER }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-[18px] font-semibold" style={{ color: TEXT }}>Step 3 of 3 — Review & run</h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Confirm the propagation plan below.</p>
            </div>
            <X size={18} className="text-[#6B7280] cursor-pointer" onClick={onClose} />
          </div>
          <StepperHeader step="review" />
        </div>

        <div className="px-8 py-6 max-w-[880px] mx-auto space-y-4">
          <div className="rounded border bg-white p-5" style={{ borderColor: BORDER }}>
            {clean ? (
              <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: "#137333" }}>
                <CheckCircle2 size={16} /> All dependencies resolved — nothing extra will be cloned
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: TEXT }}>
                <ShieldCheck size={16} style={{ color: BLUE }} /> Review your propagation plan
              </div>
            )}
            <div className="mt-3 text-[13px]" style={{ color: TEXT }}>
              <b>{selectedIds.length || 20} rules</b> · Promotions · Mode: <b style={{ textTransform: "capitalize" }}>{mode}</b>
            </div>
            <div className="mt-3 space-y-1.5 text-[12.5px]">
              <div>→ <b>{runSites.length} sites ready</b>: {shownReady.join(", ") || "us-store, uk-store, ca-store"}{extraReady > 0 ? ` (+${extraReady})` : ""}</div>
              {deferredSites.length > 0 && <div className="text-[#6B7280]">→ {deferredSites.length} sites deferred (resume anytime)</div>}
              {excludedSites.length > 0 && <div className="text-[#6B7280]">→ {excludedSites.length} sites excluded by you</div>}
            </div>
          </div>

          {!clean && (hasIncludes || hasAcknowledged) && (
            <div className="rounded border bg-white p-5 space-y-3" style={{ borderColor: BORDER }}>
              {hasIncludes && (
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wide text-[#6B7280] mb-1.5">Also as part of this run:</div>
                  <div className="text-[12.5px] text-[#374151] space-y-1">
                    <div>• 2 collections → {readySites.length || 8} sites</div>
                    <div>• 1 segment → 3 sites</div>
                    <div>• 1 field property update (v_ring → merchandisable) → 4 sites</div>
                  </div>
                </div>
              )}
              {hasAcknowledged && (
                <div className="rounded border p-3" style={{ borderColor: AMBER_BORDER, background: AMBER_BG }}>
                  <div className="text-[12px] font-semibold" style={{ color: AMBER_TEXT }}>You acknowledged:</div>
                  <ul className="mt-1 text-[12px] leading-snug list-disc pl-4" style={{ color: AMBER_TEXT }}>
                    <li>clearance on fr-store — using existing destination collection</li>
                    <li>2 rules on de-store will fail — v_ring not in catalog (feed fix needed)</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="text-[11.5px] text-[#6B7280]">
            Collections and segments are cloned first, then rules — so rules arrive with their dependencies in place.
          </div>
        </div>

        <div className="fixed left-0 right-0 bottom-0 border-t bg-white px-8 py-3 flex items-center justify-between z-20" style={{ borderColor: BORDER }}>
          <button className="text-[13px] text-[#6B7280] inline-flex items-center gap-1" onClick={() => setStep("depcheck")}>
            <ArrowLeft size={13} /> Back
          </button>
          <div className="flex items-center gap-2">
            <button className="text-[13px] text-[#6B7280]" onClick={onClose}>Cancel</button>
            <button className="rounded text-white text-[13px] font-semibold px-4 py-2 inline-flex items-center gap-2"
              style={{ background: BLUE }}
              onClick={() => onStartJob(cfg, runSites)}>
              <Send size={14} /> Run propagation — {runSites.length} sites
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {step === "config" && renderConfig()}
      {step === "depcheck" && renderDepCheck()}
      {step === "review" && renderReview()}
    </>
  );
}

function renderDepTab(
  siteKey: string,
  tab: DepTabKey,
  data: DepTab,
  mode: ConflictMode,
  setAction: (siteKey: string, tab: DepTabKey, itemId: string, action: DepAction) => void,
) {
  if (data.items.length === 0) {
    if (tab === "promotions") {
      return (
        <div className="rounded border p-4 text-[12.5px]" style={{ borderColor: "#B5DEC3", background: "#F0FBF3", color: "#137333" }}>
          <CheckCircle2 size={14} className="inline mr-1.5 -mt-0.5" />
          {data.empty ?? "No dependencies. Good to go."}
        </div>
      );
    }
    return (
      <div className="text-[12.5px] text-[#6B7280] py-2">No items to review in this tab.</div>
    );
  }

  return (
    <div className="space-y-2">
      {data.items.map(i => {
        const acted = i.action && i.action !== "none";
        if (i.kind === "missing" || i.kind === "flag-missing") {
          const isFlag = i.kind === "flag-missing";
          return (
            <div key={i.id} className="flex items-start justify-between gap-3 rounded border px-3 py-2.5"
              style={{ borderColor: acted ? "#B5DEC3" : BORDER, background: acted ? "#F0FBF3" : "#fff" }}>
              <div className="text-[12.5px]">
                <span className="font-semibold" style={{ color: TEXT }}>{i.name}</span>
                <span className="text-[#6B7280]"> · {i.detail} — affects {i.affects} rule{i.affects === 1 ? "" : "s"}</span>
                {isFlag && <div className="text-[11px] text-[#6B7280] mt-0.5">Partial copy — enables only the needed flag on the destination.</div>}
              </div>
              {i.action === "include" ? (
                <button className="inline-flex items-center gap-1 rounded border text-[12px] font-medium px-2.5 py-1"
                  style={{ borderColor: "#B5DEC3", color: "#137333", background: "#E7F5EC" }}
                  onClick={() => setAction(siteKey, tab, i.id, "none")}>
                  <Check size={12} /> Included
                </button>
              ) : (
                <button className="rounded border text-[12px] font-medium px-2.5 py-1"
                  style={{ borderColor: BLUE, color: BLUE }}
                  onClick={() => setAction(siteKey, tab, i.id, "include")}>
                  Include in this site
                </button>
              )}
            </div>
          );
        }
        if (i.kind === "conflict") {
          return (
            <div key={i.id} className="rounded border p-3" style={{ borderColor: AMBER_BORDER, background: AMBER_BG }}>
              <div className="text-[12.5px]" style={{ color: AMBER_TEXT }}>
                <b>{i.name}</b> · {i.detail}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button className={`rounded border text-[12px] font-medium px-2.5 py-1 ${i.action === "use-existing" ? "text-white" : ""}`}
                  style={i.action === "use-existing"
                    ? { background: AMBER_TEXT, borderColor: AMBER_TEXT }
                    : { borderColor: AMBER_BORDER, color: AMBER_TEXT, background: "#fff" }}
                  onClick={() => setAction(siteKey, tab, i.id, "use-existing")}>
                  Use existing
                </button>
                <button className={`rounded border text-[12px] font-medium px-2.5 py-1 ${i.action === "replace" ? "text-white" : ""}`}
                  style={i.action === "replace"
                    ? { background: BLUE, borderColor: BLUE }
                    : { borderColor: BLUE, color: BLUE, background: "#fff" }}
                  onClick={() => setAction(siteKey, tab, i.id, "replace")}>
                  Replace with source
                </button>
              </div>
              {tab === "segments" && <div className="text-[11px] mt-1.5" style={{ color: AMBER_TEXT }}>user data and attributes may differ</div>}
            </div>
          );
        }
        // hard fails
        return (
          <div key={i.id} className="rounded border p-3" style={{ borderColor: "#F1B5B0", background: "#FEF2F2" }}>
            <div className="text-[12.5px]" style={{ color: "#B42318" }}>
              <b>{i.name}</b> · {i.detail} — {i.affects} rule{i.affects === 1 ? "" : "s"} will fail on this site.
              {i.kind === "attr-absent" && <> Cannot be included — requires feed upload and re-index.</>}
              {i.kind === "type-mismatch" && <> Fix via feed upload.</>}
            </div>
            <div className="mt-2">
              <button className={`rounded border text-[12px] font-medium px-2.5 py-1 ${i.action === "excluded" ? "text-white" : ""}`}
                style={i.action === "excluded"
                  ? { background: "#B42318", borderColor: "#B42318" }
                  : { borderColor: "#F1B5B0", color: "#B42318", background: "#fff" }}
                onClick={() => setAction(siteKey, tab, i.id, "excluded")}>
                {i.action === "excluded" ? "✓ Excluded affected rules" : "Exclude affected rules on this site"}
              </button>
            </div>
          </div>
        );
      })}
      <div className="text-[11px] text-[#6B7280] pt-1">
        Mode: <b style={{ textTransform: "capitalize" }}>{mode}</b>
      </div>
    </div>
  );
}

type PendingProp = {
  cfg: FlowConfig;
  doneSites: string[];
  remainingSites: string[];
  startedBy: string;
};

function Screen1() {
  const [selected, setSelected] = useState<number[]>([1, 2]);
  const [modalOpen, setModalOpen] = useState(false);
  const [blockedOpen, setBlockedOpen] = useState(false);
  const [initial, setInitial] = useState<(Partial<FlowConfig> & { resume?: boolean }) | undefined>(undefined);
  const [job, setJob] = useState<{ progress: number; total: number; mode: ConflictMode; dests: string[] } | null>(null);
  const [pending, setPending] = useState<PendingProp | null>(null);
  const [confirmCfg, setConfirmCfg] = useState<FlowConfig | null>(null);

  const toggle = (i: number) => {
    const p = promos.find(x => x.id === i);
    if (p?.status === "Expired") return;
    setSelected(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);
  };

  const masterEligible = promos.filter(p => !p.isGlobal && p.status !== "Expired").map(p => p.id);
  const allMasterSelected = masterEligible.length > 0 && masterEligible.every(id => selected.includes(id));
  const toggleMaster = () => {
    if (allMasterSelected) setSelected(s => s.filter(id => !masterEligible.includes(id)));
    else setSelected(s => Array.from(new Set([...s, ...masterEligible])));
  };

  const globalSelected = selected.includes(0);
  const running = !!job && job.progress < 100;

  useEffect(() => {
    if (!job || job.progress >= 100) return;
    const t = setInterval(() => {
      setJob(j => j ? { ...j, progress: Math.min(100, j.progress + 8) } : j);
    }, 500);
    return () => clearInterval(t);
  }, [job]);

  const startJob = (cfg: FlowConfig, sites: string[]) => {
    if (running) { setModalOpen(false); setBlockedOpen(true); return; }
    setModalOpen(false);
    setPending(null);
    setJob({ progress: 5, total: cfg.selectedIds.length, mode: cfg.mode, dests: sites });
    toast(
      <div className="flex items-center gap-2 text-[13px]">
        <Loader2 size={14} className="animate-spin" style={{ color: BLUE }} />
        <span>Propagation in progress.</span>
        <a href="#screen-summary" className="font-semibold" style={{ color: BLUE }}>View status →</a>
      </div>,
      { duration: Infinity, id: "prop-job" }
    );
  };

  const partialStart = (cfg: FlowConfig, sites: string[]) => {
    if (running) { setModalOpen(false); setBlockedOpen(true); return; }
    // Compute a mock remaining set = all dep sites not in `sites`
    const allDeps = ["fr-store", "de-store", "ca-store"];
    const remaining = allDeps.filter(s => !sites.includes(s));
    setPending({ cfg, doneSites: sites, remainingSites: remaining, startedBy: "Suyesha B." });
    setModalOpen(false);
    setJob({ progress: 5, total: cfg.selectedIds.length, mode: cfg.mode, dests: sites });
    toast(
      <div className="flex items-center gap-2 text-[13px]">
        <Loader2 size={14} className="animate-spin" style={{ color: BLUE }} />
        <span>Propagation in progress ({sites.length} of {sites.length + remaining.length} sites).</span>
        <a href="#screen-summary" className="font-semibold" style={{ color: BLUE }}>View status →</a>
      </div>,
      { duration: Infinity, id: "prop-job" }
    );
  };

  const resumePending = () => {
    if (!pending) return;
    setSelected(pending.cfg.selectedIds);
    setInitial({ dest: pending.remainingSites, group: pending.cfg.group, mode: pending.cfg.mode, resume: true });
    setModalOpen(true);
  };

  return (
    <div className="px-6 py-6 pb-32 min-h-[800px] relative">
      <div className="flex items-start justify-between gap-6 mb-4">
        <div className="max-w-[820px]">
          <h1 className="text-[22px] font-semibold" style={{ color: TEXT }}>Promotions</h1>
          <p className="text-[13px] text-[#6B7280] mt-1 leading-relaxed">
            Highlighting your products through prioritizing, pinning, arranging, and organizing to present what the shoppers desire to view.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center justify-center rounded border bg-white" style={{ borderColor: BORDER, height: 38, width: 38 }}>
            <Search size={16} className="text-[#6B7280]" />
          </button>
          <button className="flex items-center justify-center rounded border bg-white" style={{ borderColor: BORDER, height: 38, width: 38 }}>
            <Filter size={16} className="text-[#6B7280]" />
          </button>
          <button className="flex items-center justify-center rounded border bg-white" style={{ borderColor: BORDER, height: 38, width: 38 }}>
            <MoreVertical size={16} className="text-[#6B7280]" />
          </button>
          <button className="rounded border bg-white text-[13px] font-medium px-4" style={{ borderColor: BLUE, color: BLUE, height: 38 }}>Sync</button>
          <button className="rounded text-white text-[13px] font-semibold px-4" style={{ background: BLUE, height: 38 }}>Add rule promotion</button>
        </div>
      </div>

      {/* Partial-propagation resume banner (visible to all users) */}
      {pending && pending.remainingSites.length > 0 && (
        <div className="mb-3 flex items-center justify-between gap-3 rounded border px-4 py-2.5" style={{ borderColor: AMBER_BORDER, background: AMBER_BG }}>
          <div className="flex items-center gap-2 text-[13px]" style={{ color: AMBER_TEXT }}>
            <AlertTriangle size={14} />
            <span>
              <b>Propagation in progress</b> — {pending.doneSites.length} of {pending.doneSites.length + pending.remainingSites.length} sites done.
              Started by <b>{pending.startedBy}</b>.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={resumePending} className="text-[12.5px] font-semibold" style={{ color: AMBER_TEXT }}>
              Resume →
            </button>
            <button onClick={() => setPending(null)} className="text-[12px] text-[#6B7280] hover:text-[#374151]">Discard</button>
          </div>
        </div>
      )}

      {/* Global rule banner */}
      {globalSelected ? (
        <div className="mb-3 flex items-center gap-2 rounded border px-4 py-2.5" style={{ borderColor: AMBER_BORDER, background: AMBER_BG }}>
          <AlertTriangle size={14} style={{ color: AMBER_TEXT }} />
          <span className="text-[13px]" style={{ color: AMBER_TEXT }}>
            <b>Global rule added</b> — this will propagate as-is to destination sites.
          </span>
        </div>
      ) : (
        <div className="mb-3 flex items-center gap-2 rounded border px-4 py-2.5" style={{ borderColor: "#BFDBFE", background: BLUE_BG }}>
          <Info size={14} style={{ color: BLUE }} />
          <span className="text-[13px]" style={{ color: TEXT }}>
            <b>Global rule not included in propagation.</b> Check it manually if you want it to propagate too.
          </span>
        </div>
      )}

      {/* Job progress banner */}
      {job && (
        <div className="mb-3 flex items-center justify-between rounded border px-4 py-3" style={{ borderColor: "#BFDBFE", background: BLUE_BG }}>
          <div className="flex items-center gap-3 text-[13px] flex-1" style={{ color: TEXT }}>
            {job.progress < 100
              ? <Loader2 size={14} className="animate-spin" style={{ color: BLUE }} />
              : <CheckCircle2 size={14} style={{ color: "#137333" }} />}
            <span>
              {job.progress < 100 ? "Propagating" : "Propagation complete for"} <b>{job.total}</b> rule{job.total === 1 ? "" : "s"} to <b>{job.dests.length}</b> site{job.dests.length === 1 ? "" : "s"} · <span className="uppercase text-[11px] tracking-wide">{job.mode}</span>
            </span>
            <div className="flex-1 max-w-[240px] h-1.5 rounded-full bg-white overflow-hidden">
              <div className="h-full transition-all" style={{ width: `${job.progress}%`, background: BLUE }} />
            </div>
            <span className="text-[12px] font-medium" style={{ color: BLUE }}>{job.progress}%</span>
            <a href="#screen-summary" className="font-semibold ml-1 cursor-pointer" style={{ color: BLUE }}>View status →</a>
          </div>
          <X size={14} className="text-[#6B7280] cursor-pointer" onClick={() => { setJob(null); toast.dismiss("prop-job"); }} />
        </div>
      )}

      {/* Table card */}
      <div className="rounded-md border bg-white" style={{ borderColor: BORDER }}>
        <div className="grid bg-white" style={{ gridTemplateColumns: "44px 1.1fr 1.4fr 1.3fr 60px" }}>
          <div className="flex items-center justify-center py-4">
            <input type="checkbox" checked={allMasterSelected} onChange={toggleMaster}
              className="h-4 w-4 cursor-pointer accent-[#2E75B6]"
              title="Select all eligible rules (excludes Global and Expired)" />
          </div>
          <div className="px-5 py-4 text-[14px] font-semibold border-r border-l" style={{ borderColor: BORDER, color: TEXT }}>Query</div>
          <div className="px-5 py-4 text-[14px] font-semibold border-r" style={{ borderColor: BORDER, color: TEXT }}>Campaign Details</div>
          <div className="px-5 py-4 text-[14px] font-semibold border-r flex items-center gap-1.5" style={{ borderColor: BORDER, color: TEXT }}>
            Campaign Performance
            <Info size={14} className="text-[#9CA3AF]" />
          </div>
          <div className="px-5 py-4" />
        </div>

        {promos.map(p => (
          <PromoRow key={p.id} p={p} selected={selected.includes(p.id)} onToggle={() => toggle(p.id)} onPropagate={(id) => { if (running) { setBlockedOpen(true); return; } setSelected([id]); setInitial(undefined); setModalOpen(true); }} />
        ))}
      </div>

      {/* Floating bulk action bar */}
      {selected.length > 0 && !modalOpen && (
        <div className="fixed left-1/2 bottom-6 -translate-x-1/2 z-40 flex items-center gap-2 rounded-full shadow-2xl px-4 py-2 bg-[#111827] text-white text-[13px]">
          <span className="font-semibold">{selected.length} rule{selected.length === 1 ? "" : "s"} selected</span>
          <span className="opacity-30 mx-1">|</span>
          <button
            onClick={() => { if (running) { setBlockedOpen(true); return; } setInitial(undefined); setModalOpen(true); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold" style={{ background: BLUE }}
            title="Propagate selected rules">
            <Radio size={14} /> Propagate
          </button>
          <button className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-white/10">
            <Trash2 size={14} />
          </button>
          <button className="opacity-70 hover:opacity-100 pl-1" onClick={() => setSelected([])}>
            <X size={14} />
          </button>
        </div>
      )}

      <PropagationFlow
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedIds={selected}
        initial={initial}
        onStartJob={startJob}
        onPartialStart={partialStart}
        onConfirm={(cfg) => { setModalOpen(false); setConfirmCfg(cfg); }}
      />
      <BlockedPropagationModal open={blockedOpen} onClose={() => setBlockedOpen(false)} />
      {confirmCfg && (
        <ConfirmationPage
          onBack={() => { setConfirmCfg(null); setModalOpen(true); }}
          onClose={() => setConfirmCfg(null)}
          onRun={() => { setConfirmCfg(null); toast("Propagation started."); }}
        />
      )}
    </div>
  );
}


// ---------- SCREEN 2 ----------
const targetSites: { key: string; lang: string; env: "PROD" | "DEV" }[] = [
  { key: "columbia-de-prod", lang: "de", env: "PROD" },
  { key: "columbia-fr-prod", lang: "fr", env: "PROD" },
  { key: "columbia-it-prod", lang: "it", env: "PROD" },
  { key: "columbia-es-prod", lang: "es", env: "PROD" },
  { key: "columbia-nl-prod", lang: "nl", env: "PROD" },
  { key: "columbia-pl-prod", lang: "pl", env: "PROD" },
  { key: "columbia-de-dev",  lang: "de", env: "DEV"  },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <label className="block text-[12px] font-medium mb-1.5" style={{ color: TEXT }}>{label}</label>
      {children}
    </div>
  );
}
void Field;

function Input({ value, placeholder }: { value?: string; placeholder?: string }) {
  return (
    <input defaultValue={value} placeholder={placeholder}
      className="w-full rounded border bg-white px-3 text-[13px] outline-none focus:ring-2"
      style={{ borderColor: BORDER, height: 36 }} />
  );
}



// ---------- SCREEN 3 ----------
function Screen3() {
  const sites = [
    { key: "columbia-de-prod", lang: "de", query: "jacket", hint: "German equivalent e.g. Jacke", field: "category:Jackets" },
    { key: "columbia-fr-prod", lang: "fr", query: "jacket", hint: "French equivalent e.g. veste", field: "category:Jackets" },
    { key: "columbia-it-prod", lang: "it", query: "jacket", hint: "Italian equivalent e.g. giacca", field: "category:Jackets" },
  ];
  return (
    <div className="relative min-h-[700px]" style={{ background: "rgba(15,23,42,0.5)" }}>
      <div className="absolute inset-0 p-8 opacity-20 pointer-events-none">
        <div className="bg-white rounded h-full" />
      </div>

      <div className="relative mx-auto bg-white rounded-md shadow-xl mt-10 mb-10" style={{ width: "90%", maxWidth: 1100 }}>
        <div className="flex items-start justify-between border-b px-6 py-5" style={{ borderColor: BORDER }}>
          <div>
            <h2 className="text-[18px] font-semibold" style={{ color: TEXT }}>Propagate rule to 3 sites</h2>
            <p className="text-[13px] text-[#6B7280] mt-1">Review and adjust language-specific values for each site before confirming.</p>
          </div>
          <X size={18} className="text-[#6B7280] cursor-pointer" />
        </div>

        <div className="px-6 py-5">
          <div className="rounded border overflow-hidden" style={{ borderColor: BORDER }}>
            <table className="w-full text-[13px]">
              <thead className="bg-[#F9FAFB] text-[12px] text-[#6B7280]">
                <tr className="text-left">
                  <th className="px-4 py-3 font-medium w-[28%]">Site</th>
                  <th className="px-4 py-3 font-medium w-[30%]">Query</th>
                  <th className="px-4 py-3 font-medium w-[30%]">Field / Attribute value</th>
                  <th className="px-4 py-3 font-medium w-[12%]">Status</th>
                </tr>
              </thead>
              <tbody>
                {sites.map(s => (
                  <tr key={s.key} className="border-t align-top" style={{ borderColor: "#F1F2F4" }}>
                    <td className="px-4 py-4">
                      <div className="text-[13px] font-medium" style={{ color: TEXT }}>{s.key}</div>
                      <div className="mt-1.5 flex gap-1.5"><Pill text={s.lang} /><Pill text="PROD" tone="dark" /></div>
                    </td>
                    <td className="px-4 py-4">
                      <Input value={s.query} />
                      <div className="text-[11px] text-[#9CA3AF] mt-1">{s.hint}</div>
                    </td>
                    <td className="px-4 py-4">
                      <Input value={s.field} />
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[12px] font-medium" style={{ background: "#E7F6EC", color: "#1E7E34" }}>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" /> Ready
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[12px] text-[#6B7280] mt-3">Rules that are already overridden at the site level for this query will not be affected.</p>
          <label className="mt-3 flex items-center gap-2 text-[13px]" style={{ color: TEXT }}>
            <input type="checkbox" />
            Remember selected sites for future propagations from <b className="font-semibold">columbia-en-prod</b>
          </label>
        </div>

        <div className="flex items-center justify-between border-t px-6 py-4" style={{ borderColor: BORDER }}>
          <a className="text-[13px] font-medium cursor-pointer" style={{ color: BLUE }}>← Back</a>
          <div className="flex items-center gap-4">
            <a className="text-[13px] text-[#6B7280] cursor-pointer">Cancel</a>
            <button className="rounded text-white text-[13px] font-medium px-5 py-2" style={{ background: BLUE }}>Confirm and propagate</button>
          </div>
        </div>
      </div>
    </div>
  );
}


// ---------- SCREEN 4: Manage > Configure site > Site Propagation ----------
type SiteRow = {
  name: string;
  env: "DEV" | "PROD";
  lang: string;
  region: string;
  groups: { name: string; type: "site" | "language" }[];
  roles: ("source" | "destination")[];
  lastProp: string;
};

const SITES: SiteRow[] = [
  { name: "columbia-en-prod", env: "PROD", lang: "EN", region: "US", groups: [{ name: "Columbia Global", type: "site" }], roles: ["source"], lastProp: "2 days ago" },
  { name: "columbia-fr-prod", env: "PROD", lang: "FR", region: "EU", groups: [{ name: "Columbia Global", type: "site" }, { name: "French Stores", type: "language" }], roles: ["destination", "source"], lastProp: "2 days ago" },
  { name: "columbia-de-prod", env: "PROD", lang: "DE", region: "EU", groups: [{ name: "Columbia Global", type: "site" }], roles: ["destination"], lastProp: "5 days ago" },
  { name: "columbia-it-prod", env: "PROD", lang: "IT", region: "EU", groups: [{ name: "Columbia Global", type: "site" }], roles: ["destination"], lastProp: "5 days ago" },
  { name: "columbia-au-dev", env: "DEV", lang: "EN", region: "AU", groups: [], roles: [], lastProp: "Never" },
  { name: "columbia-ca-fr-prod", env: "PROD", lang: "FR", region: "US", groups: [{ name: "French Stores", type: "language" }], roles: ["destination"], lastProp: "1 week ago" },
];

const GROUPS = [
  { name: "Columbia Global", type: "site" as const, lang: null as string | null, sites: [
    { name: "columbia-en-prod", role: "source" as const },
    { name: "columbia-fr-prod", role: "destination" as const },
    { name: "columbia-de-prod", role: "destination" as const },
    { name: "columbia-it-prod", role: "destination" as const },
  ]},
  { name: "French Stores", type: "language" as const, lang: "FR" as string | null, sites: [
    { name: "columbia-fr-prod", role: "source" as const },
    { name: "columbia-ca-fr-prod", role: "destination" as const },
  ]},
];

function EnvTag({ env }: { env: "DEV" | "PROD" }) {
  const isDev = env === "DEV";
  return (
    <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide"
      style={{ background: isDev ? "#FFF1E6" : "#E7F6EC", color: isDev ? "#C2410C" : "#1E7E34" }}>
      {env}
    </span>
  );
}

function GroupChip({ name, type }: { name: string; type: "site" | "language" }) {
  const isLang = type === "language";
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
      style={{ background: isLang ? "#F3EAFB" : BLUE_BG, color: isLang ? "#6B21A8" : BLUE }}>
      {isLang && <Globe size={10} />}
      {name}
    </span>
  );
}

function RolePill({ role }: { role: "source" | "destination" | "both" }) {
  const isSource = role === "source";
  const isBoth = role === "both";
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium"
      style={{
        background: isSource ? "#ECFDF3" : isBoth ? "#F3E8FF" : "#EFF6FF",
        color: isSource ? "#067647" : isBoth ? "#7C3AED" : "#1D4ED8",
        border: `1px solid ${isSource ? "#A7F3D0" : isBoth ? "#D8B4FE" : "#BFDBFE"}`,
      }}>
      {isSource ? <ArrowUp size={10} strokeWidth={2.5} /> : isBoth ? <ArrowLeftRight size={10} strokeWidth={2.5} /> : <ArrowDown size={10} strokeWidth={2.5} />}
      {isSource ? "Source site" : isBoth ? "Both Site" : "Receiver site"}
    </span>
  );
}

function SitesManageScreen() {
  const [tab, setTab] = useState<"sites" | "groups">("sites");
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="relative">
      <div className="bg-white border-b px-8 pt-6 pb-0" style={{ borderColor: BORDER }}>
        <div className="text-[12px] text-[#6B7280] mb-2">
          Manage <span className="mx-1.5">/</span> Configure site <span className="mx-1.5">/</span>
          <span className="text-[#374151] font-medium">Site Propagation</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[20px] font-semibold" style={{ color: TEXT }}>Sites</h1>
            <p className="text-[13px] text-[#6B7280] mt-0.5">Manage your sites, groups and propagation settings.</p>
          </div>
          {tab === "groups" && (
            <button onClick={() => setCreateOpen(true)} className="flex items-center gap-1.5 rounded text-white text-[13px] font-medium px-3.5 py-2" style={{ background: BLUE }}>
              <Plus size={14} /> Create Group
            </button>
          )}
        </div>

        <div className="flex items-center gap-6 mt-5">
          {(["sites", "groups"] as const).map(t => {
            const active = tab === t;
            return (
              <button key={t} onClick={() => setTab(t)}
                className="text-[13px] pb-3 cursor-pointer"
                style={active
                  ? { color: BLUE, borderBottom: `2px solid ${BLUE}`, fontWeight: 600, marginBottom: -1 }
                  : { color: "#6B7280" }}>
                {t === "sites" ? "Sites" : "Site Groups"}
                <span className="ml-1.5 text-[11px] text-[#9CA3AF]">{t === "sites" ? SITES.length : GROUPS.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-8 bg-[#F7F8FA]">
        {tab === "sites" ? <SitesTab /> : <GroupsTab onCreate={() => setCreateOpen(true)} />}
      </div>

      {createOpen && <CreateGroupModal onClose={() => setCreateOpen(false)} />}
    </div>
  );
}

function SitesTab() {
  const [rows, setRows] = useState<SiteRow[]>(SITES);
  const [saved, setSaved] = useState<SiteRow[]>(SITES);
  const [search, setSearch] = useState("");

  // Two-level DnD state
  const [dragSite, setDragSite] = useState<string | null>(null);
  const [overSite, setOverSite] = useState<string | null>(null);
  const [dragRegion, setDragRegion] = useState<string | null>(null);
  const [overRegion, setOverRegion] = useState<string | null>(null);

  const filterActive = search.trim().length > 0;
  const dirty = useMemo(
    () => rows.map(r => r.name).join("|") !== saved.map(r => r.name).join("|"),
    [rows, saved]
  );

  // Group by region preserving the current order
  const regionOrder = useMemo(() => {
    const seen: string[] = [];
    rows.forEach(r => { if (!seen.includes(r.region)) seen.push(r.region); });
    return seen;
  }, [rows]);

  const grouped = useMemo(() => {
    const map: Record<string, SiteRow[]> = {};
    regionOrder.forEach(rg => { map[rg] = []; });
    rows.forEach(r => { map[r.region].push(r); });
    return map;
  }, [rows, regionOrder]);

  const globalRank = useMemo(() => {
    const m: Record<string, number> = {};
    rows.forEach((r, i) => { m[r.name] = i + 1; });
    return m;
  }, [rows]);

  const q = search.trim().toLowerCase();
  const matches = (s: SiteRow) =>
    !q || s.name.toLowerCase().includes(q) || s.lang.toLowerCase().includes(q) || s.region.toLowerCase().includes(q);

  // Site drag (within region)
  const onSiteDragStart = (e: React.DragEvent, key: string) => {
    if (filterActive) { e.preventDefault(); return; }
    setDragSite(key);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", key);
  };
  const onSiteDragOver = (e: React.DragEvent, key: string, region: string) => {
    if (!dragSite) return;
    const from = rows.find(r => r.name === dragSite);
    if (!from || from.region !== region) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (overSite !== key) setOverSite(key);
  };
  const onSiteDrop = (e: React.DragEvent, key: string, region: string) => {
    e.preventDefault();
    if (!dragSite || dragSite === key) { setDragSite(null); setOverSite(null); return; }
    const fromRow = rows.find(r => r.name === dragSite);
    if (!fromRow || fromRow.region !== region) { setDragSite(null); setOverSite(null); return; }
    setRows(prev => {
      const from = prev.findIndex(r => r.name === dragSite);
      const to = prev.findIndex(r => r.name === key);
      if (from < 0 || to < 0) return prev;
      const next = prev.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setDragSite(null); setOverSite(null);
  };

  // Region drag (reorder whole region blocks)
  const onRegionDragStart = (e: React.DragEvent, region: string) => {
    if (filterActive) { e.preventDefault(); return; }
    setDragRegion(region);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", region);
  };
  const onRegionDragOver = (e: React.DragEvent, region: string) => {
    if (!dragRegion) return;
    e.preventDefault();
    if (overRegion !== region) setOverRegion(region);
  };
  const onRegionDrop = (e: React.DragEvent, region: string) => {
    e.preventDefault();
    if (!dragRegion || dragRegion === region) { setDragRegion(null); setOverRegion(null); return; }
    setRows(prev => {
      const order = regionOrder.slice();
      const from = order.indexOf(dragRegion);
      const to = order.indexOf(region);
      if (from < 0 || to < 0) return prev;
      order.splice(from, 1);
      order.splice(to, 0, dragRegion);
      const next: SiteRow[] = [];
      order.forEach(rg => prev.filter(r => r.region === rg).forEach(r => next.push(r)));
      return next;
    });
    setDragRegion(null); setOverRegion(null);
  };

  const onSave = () => {
    const previous = saved;
    setSaved(rows);
    toast("Site order updated.", {
      duration: 5000,
      action: {
        label: "Undo",
        onClick: () => { setRows(previous); setSaved(previous); },
      },
    });
  };
  const onDiscard = () => setRows(saved);

  if (SITES.length === 0) {
    return (
      <div className="bg-white rounded-md border p-12 text-center" style={{ borderColor: BORDER }}>
        <Globe size={32} className="mx-auto text-[#9CA3AF]" />
        <h3 className="mt-3 text-[15px] font-semibold" style={{ color: TEXT }}>No sites configured yet</h3>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-md border" style={{ borderColor: BORDER }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: BORDER }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded border px-2.5 py-1.5 w-[280px]" style={{ borderColor: BORDER }}>
            <Search size={14} className="text-[#9CA3AF]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="text-[13px] outline-none flex-1 bg-transparent"
              placeholder="Search sites"
            />
          </div>
          {filterActive ? (
            <span className="text-[12px] text-[#B45309] bg-[#FEF6E7] border border-[#FDE7B0] rounded px-2 py-1">
              Clear search to reorder sites
            </span>
          ) : (
            <span className="text-[12px] text-[#6B7280] flex items-center gap-1">
              <GripVertical size={12} /> Drag rows to reorder within a region; drag region headers to reorder regions
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {dirty ? (
            <>
              <button onClick={onDiscard} className="text-[12px] text-[#6B7280] hover:text-[#374151] underline">Discard changes</button>
              <button onClick={onSave} className="rounded text-white text-[13px] font-medium px-3.5 py-1.5" style={{ background: BLUE }}>
                Save order
              </button>
            </>
          ) : (
            <button className="flex items-center gap-1.5 rounded border px-3 py-1.5 text-[13px]" style={{ borderColor: BORDER, color: "#374151" }}>
              <Filter size={13} /> Filters
            </button>
          )}
        </div>
      </div>
      <table className="w-full text-[13px]">
        <thead className="bg-[#F9FAFB] text-[12px] text-[#6B7280]">
          <tr className="text-left">
            <th className="px-2 py-2.5 font-medium w-[32px]"></th>
            <th className="px-3 py-2.5 font-medium w-[56px]">Rank</th>
            <th className="px-4 py-2.5 font-medium">Site Name</th>
            <th className="px-4 py-2.5 font-medium">Language</th>
            <th className="px-4 py-2.5 font-medium">Groups</th>
            <th className="px-4 py-2.5 font-medium">Role</th>
            <th className="px-4 py-2.5 font-medium">Last Propagated</th>
            <th className="px-4 py-2.5 font-medium w-[40px]"></th>
          </tr>
        </thead>
        <tbody>
          {regionOrder.map(region => {
            const sites = grouped[region].filter(matches);
            if (q && sites.length === 0) return null;
            const isRegionOver = overRegion === region && dragRegion && dragRegion !== region;
            const isRegionDragging = dragRegion === region;
            return (
              <React.Fragment key={region}>
                <tr
                  onDragOver={(e) => onRegionDragOver(e, region)}
                  onDrop={(e) => onRegionDrop(e, region)}
                  onDragEnd={() => { setDragRegion(null); setOverRegion(null); }}
                  className="bg-[#F9FAFB]"
                  style={{
                    opacity: isRegionDragging ? 0.4 : 1,
                    borderTop: isRegionOver ? "2px solid #2E75B6" : "1px solid #F1F2F4",
                    background: isRegionOver ? "#EAF3FB" : undefined,
                  }}
                >
                  <td className="px-2 py-2">
                    <span
                      draggable={!filterActive}
                      onDragStart={(e) => onRegionDragStart(e, region)}
                      className={`inline-flex items-center justify-center text-[#9CA3AF] ${filterActive ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[#374151]"}`}
                      title={filterActive ? "Clear search to reorder" : "Drag to reorder region"}
                    >
                      <GripVertical size={16} />
                    </span>
                  </td>
                  <td colSpan={7} className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#374151]">{region}</span>
                      <span className="text-[11px] text-[#9CA3AF]">{grouped[region].length} site{grouped[region].length === 1 ? "" : "s"}</span>
                    </div>
                  </td>
                </tr>
                {sites.map(s => {
                  const isDragging = dragSite === s.name;
                  const isOver = overSite === s.name && dragSite && dragSite !== s.name;
                  return (
                    <tr
                      key={s.name}
                      onDragOver={(e) => onSiteDragOver(e, s.name, region)}
                      onDrop={(e) => onSiteDrop(e, s.name, region)}
                      onDragEnd={() => { setDragSite(null); setOverSite(null); }}
                      className="border-t hover:bg-[#FAFBFC] group"
                      style={{
                        borderColor: "#F1F2F4",
                        opacity: isDragging ? 0.4 : 1,
                        background: isOver ? "#F0F7FF" : undefined,
                        borderTop: isOver ? "2px solid #2E75B6" : undefined,
                      }}
                    >
                      <td className="px-2 py-3">
                        <span
                          draggable={!filterActive}
                          onDragStart={(e) => onSiteDragStart(e, s.name)}
                          className={`inline-flex items-center justify-center text-[#9CA3AF] opacity-0 group-hover:opacity-100 ${filterActive ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing hover:text-[#374151]"}`}
                          title={filterActive ? "Clear search to reorder" : "Drag to reorder"}
                        >
                          <GripVertical size={16} />
                        </span>
                      </td>
                      <td className="px-3 py-3 text-[12px] text-[#6B7280] tabular-nums">{globalRank[s.name]}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium" style={{ color: TEXT }}>{s.name}</span>
                          <EnvTag env={s.env} />
                        </div>
                      </td>
                      <td className="px-4 py-3"><Pill text={s.lang} /></td>
                      <td className="px-4 py-3">
                        {s.groups.length === 0
                          ? <span className="text-[12px] text-[#9CA3AF]">—</span>
                          : <div className="flex flex-wrap gap-1">
                              {s.groups.slice(0, 2).map(g => <GroupChip key={g.name} {...g} />)}
                              {s.groups.length > 2 && (
                                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: "#F3F4F6", color: "#4B5563" }}>
                                  +{s.groups.length - 2}
                                </span>
                              )}
                            </div>}
                      </td>
                      <td className="px-4 py-3">
                        {s.roles.length === 0
                          ? <span className="text-[12px] text-[#9CA3AF]">—</span>
                          : s.roles.includes("source") && s.roles.includes("destination")
                            ? <RolePill role="both" />
                            : <div className="flex flex-wrap gap-1">{s.roles.map(r => <RolePill key={r} role={r} />)}</div>}
                      </td>
                      <td className="px-4 py-3 text-[12px] text-[#6B7280]">{s.lastProp}</td>
                      <td className="px-4 py-3"><MoreVertical size={15} className="text-[#9CA3AF] cursor-pointer" /></td>
                    </tr>
                  );
                })}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


function GroupsTab({ onCreate }: { onCreate: () => void }) {
  if (GROUPS.length === 0) {
    return (
      <div className="bg-white rounded-md border p-12 text-center" style={{ borderColor: BORDER }}>
        <Boxes size={32} className="mx-auto text-[#9CA3AF]" />
        <h3 className="mt-3 text-[15px] font-semibold" style={{ color: TEXT }}>No groups created yet</h3>
        <p className="mt-1 text-[13px] text-[#6B7280]">Create a group to start propagating rules across sites.</p>
        <button onClick={onCreate} className="mt-4 inline-flex items-center gap-1.5 rounded text-white text-[13px] font-medium px-3.5 py-2" style={{ background: BLUE }}>
          <Plus size={14} /> Create Group
        </button>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4">
      {GROUPS.map(g => (
        <div key={g.name} className="bg-white rounded-md border p-5 shadow-sm" style={{ borderColor: BORDER }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-[15px] font-semibold" style={{ color: TEXT }}>{g.name}</h3>
                <GroupChip name={g.type === "language" ? `Language Group: ${g.lang}` : "Site Group"} type={g.type} />
              </div>
              <p className="text-[12px] text-[#6B7280] mt-1">{g.sites.length} sites</p>
            </div>
            <MoreVertical size={16} className="text-[#9CA3AF] cursor-pointer" />
          </div>

          <div className="mt-4 border-t pt-3 space-y-2" style={{ borderColor: "#F1F2F4" }}>
            {g.sites.map(s => (
              <div key={s.name} className="flex items-center justify-between text-[13px]">
                <span style={{ color: TEXT }}>{s.name}</span>
                <RolePill role={s.role} />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4 pt-3 border-t" style={{ borderColor: "#F1F2F4" }}>
            <button className="text-[12px] font-medium" style={{ color: BLUE }}>Edit Group</button>
            <button className="text-[12px] font-medium text-[#B42318]">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function CreateGroupModal({ onClose }: { onClose: () => void }) {
  const [langAware, setLangAware] = useState(true);
  const [selected, setSelected] = useState<string[]>(["columbia-en-prod", "columbia-fr-prod"]);
  return (
    <div className="absolute inset-0 z-30 flex items-start justify-center pt-16" style={{ background: "rgba(15,23,42,0.45)" }}>
      <div className="bg-white rounded-md shadow-xl w-[640px] max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: BORDER }}>
          <h3 className="text-[16px] font-semibold" style={{ color: TEXT }}>Create Group</h3>
          <X size={18} className="text-[#6B7280] cursor-pointer" onClick={onClose} />
        </div>

        <div className="px-5 py-4 overflow-auto space-y-4">
          <div>
            <label className="text-[12px] font-medium text-[#374151]">Group Name</label>
            <input className="mt-1 w-full rounded border px-2.5 py-1.5 text-[13px] outline-none" style={{ borderColor: BORDER }} placeholder="e.g. Columbia EU" />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-medium text-[#374151]">Language-aware group</label>
              <button
                onClick={() => setLangAware(v => !v)}
                className="inline-flex items-center rounded-full p-0.5 transition-colors"
                style={{ background: langAware ? "#6D28D9" : "#D1D5DB", width: 32, height: 18 }}
                aria-pressed={langAware}
              >
                <span
                  className="block rounded-full bg-white shadow transition-transform"
                  style={{ width: 14, height: 14, transform: langAware ? "translateX(14px)" : "translateX(0px)" }}
                />
              </button>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">
              When enabled, language-sensitive rules (Synonyms, Stemming, Stopwords, Concepts, Spellcheck) will be flagged before propagating to sites in this group.
            </p>
          </div>

          {langAware && (
            <div className="rounded p-2.5 flex items-start gap-2" style={{ background: "#F7F3FF", border: "1px solid #E4D7FB" }}>
              <Globe size={13} style={{ color: "#6D28D9" }} className="mt-0.5 shrink-0" />
              <p className="text-[11px] leading-snug" style={{ color: "#5B21B6" }}>
                This group will apply language-aware propagation rules automatically.
              </p>
            </div>
          )}

          <div>
            <label className="text-[12px] font-medium text-[#374151]">Select Sites</label>
            <div className="mt-1.5 rounded border divide-y" style={{ borderColor: BORDER }}>
              {SITES.map(s => {
                const checked = selected.includes(s.name);
                return (
                  <div key={s.name} className="flex items-center justify-between px-3 py-2">
                    <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                      <input type="checkbox" checked={checked}
                        onChange={() => {
                          setSelected(checked ? selected.filter(n => n !== s.name) : [...selected, s.name]);
                        }} />
                      <span style={{ color: TEXT }}>{s.name}</span>
                      <EnvTag env={s.env} />
                      <Pill text={s.lang} />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        <div className="flex items-center justify-end gap-3 border-t px-5 py-3" style={{ borderColor: BORDER }}>
          <button onClick={onClose} className="text-[13px] text-[#6B7280]">Cancel</button>
          <button className="rounded text-white text-[13px] font-medium px-4 py-2" style={{ background: BLUE }}>Create Group</button>
        </div>
      </div>
    </div>
  );
}


// ---------- Activity History Screen ----------
type ActivityStatus = "running" | "success" | "partial" | "failed";
type ActivityMode = "override" | "skip";
type DestRow = { site: string; env: "PROD" | "DEV"; lang: string; propagated: number; skipped: number; failed: number; status: "synced" | "partial" | "queued" | "in_progress" };
type ActivityEvent = {
  id: string;
  status: ActivityStatus;
  mode: ActivityMode;
  user: string;
  ruleCount: number;
  ruleType: string;
  timeAgo: string;
  timestamp: string;
  dateGroup: "today" | "yesterday";
  source: { site: string; env: "PROD" | "DEV"; lang: string };
  destinations: DestRow[];
  totals: { propagated: number; skipped: number; failed: number };
  message?: { tone: "amber" | "red"; text: string };
};

const ACTIVITY_EVENTS: ActivityEvent[] = [
  {
    id: "a1",
    status: "running",
    mode: "override",
    user: "priya.sharma@unbxd.com",
    ruleCount: 12, ruleType: "Promotions",
    timeAgo: "2 min ago", timestamp: "14:32",
    dateGroup: "today",
    source: { site: "Columbia US", env: "PROD", lang: "EN·US" },
    destinations: [
      { site: "Columbia UK", env: "PROD", lang: "EN·GB", propagated: 8, skipped: 0, failed: 0, status: "in_progress" },
      { site: "Columbia FR", env: "PROD", lang: "FR·FR", propagated: 5, skipped: 2, failed: 0, status: "in_progress" },
      { site: "Columbia DE", env: "DEV", lang: "DE·DE", propagated: 0, skipped: 0, failed: 0, status: "queued" },
    ],
    totals: { propagated: 13, skipped: 2, failed: 0 },
  },
  {
    id: "a2",
    status: "partial",
    mode: "override",
    user: "aditya.rao@unbxd.com",
    ruleCount: 8, ruleType: "Promotions",
    timeAgo: "1 h ago", timestamp: "13:05",
    dateGroup: "today",
    source: { site: "Columbia US", env: "PROD", lang: "EN·US" },
    destinations: [
      { site: "Columbia UK", env: "PROD", lang: "EN·GB", propagated: 8, skipped: 0, failed: 0, status: "synced" },
      { site: "Columbia FR", env: "PROD", lang: "FR·FR", propagated: 6, skipped: 0, failed: 2, status: "partial" },
    ],
    totals: { propagated: 14, skipped: 0, failed: 2 },
    message: { tone: "red", text: "2 rules failed on Columbia FR: field `product_group_id` not found on destination site" },
  },
  {
    id: "a3",
    status: "success",
    mode: "skip",
    user: "maria.gomez@unbxd.com",
    ruleCount: 5, ruleType: "Merchandising",
    timeAgo: "3 h ago", timestamp: "11:18",
    dateGroup: "today",
    source: { site: "Columbia UK", env: "PROD", lang: "EN·GB" },
    destinations: [
      { site: "Columbia FR", env: "PROD", lang: "FR·FR", propagated: 5, skipped: 0, failed: 0, status: "synced" },
    ],
    totals: { propagated: 5, skipped: 0, failed: 0 },
    message: { tone: "amber", text: "Language mismatch warning was acknowledged before running (EN → FR)" },
  },
  {
    id: "a4",
    status: "failed",
    mode: "override",
    user: "priya.sharma@unbxd.com",
    ruleCount: 4, ruleType: "Promotions",
    timeAgo: "Yesterday", timestamp: "18:44",
    dateGroup: "yesterday",
    source: { site: "Columbia US", env: "PROD", lang: "EN·US" },
    destinations: [
      { site: "Columbia JP", env: "DEV", lang: "JA·JP", propagated: 0, skipped: 0, failed: 4, status: "partial" },
    ],
    totals: { propagated: 0, skipped: 0, failed: 4 },
    message: { tone: "red", text: "All 4 collections dropped — no matching products found on destination site" },
  },
  {
    id: "a5",
    status: "success",
    mode: "override",
    user: "leo.chen@unbxd.com",
    ruleCount: 20, ruleType: "Search",
    timeAgo: "Yesterday", timestamp: "09:12",
    dateGroup: "yesterday",
    source: { site: "Columbia US", env: "PROD", lang: "EN·US" },
    destinations: [
      { site: "Columbia UK", env: "PROD", lang: "EN·GB", propagated: 20, skipped: 0, failed: 0, status: "synced" },
      { site: "Columbia FR", env: "PROD", lang: "FR·FR", propagated: 20, skipped: 0, failed: 0, status: "synced" },
      { site: "Columbia DE", env: "PROD", lang: "DE·DE", propagated: 20, skipped: 0, failed: 0, status: "synced" },
      { site: "Columbia JP", env: "DEV", lang: "JA·JP", propagated: 20, skipped: 0, failed: 0, status: "synced" },
    ],
    totals: { propagated: 80, skipped: 0, failed: 0 },
  },
];

function ActivityStatusBadge({ status }: { status: ActivityStatus }) {
  if (status === "running") return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: "#EEF4FB", color: BLUE, border: "1px solid #CFE0F1" }}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: BLUE }}></span>
        <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: BLUE }}></span>
      </span>
      Running
    </span>
  );
  if (status === "success") return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: "#E7F5EC", color: "#137333", border: "1px solid #B5DEC3" }}>
      <Check size={10} /> Success
    </span>
  );
  if (status === "partial") return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: AMBER_BG, color: AMBER_TEXT, border: `1px solid ${AMBER_BORDER}` }}>
      <AlertTriangle size={10} /> Partial success
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: "#FDECEC", color: "#B42318", border: "1px solid #F1B5B0" }}>
      <XCircle size={10} /> Failed
    </span>
  );
}

function StatusIcon({ status }: { status: ActivityStatus }) {
  const map = {
    running: { bg: "#EEF4FB", fg: BLUE },
    success: { bg: "#E7F5EC", fg: "#137333" },
    partial: { bg: AMBER_BG, fg: AMBER_TEXT },
    failed: { bg: "#FDECEC", fg: "#B42318" },
  }[status];
  return (
    <div className="self-start flex items-center justify-center rounded-full" style={{ width: 28, height: 28, background: map.bg }}>
      <Radio size={16} style={{ color: map.fg }} />
    </div>
  );
}

function SiteChip({ site, env, lang }: { site: string; env: "PROD" | "DEV"; lang: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[12px] bg-white" style={{ borderColor: BORDER }}>
      <span className="inline-flex items-center rounded-sm px-1 py-[1px] text-[9px] font-semibold"
        style={env === "PROD"
          ? { background: "#E7F5EC", color: "#137333" }
          : { background: AMBER_BG, color: AMBER_TEXT }}>
        {env}
      </span>
      <span style={{ color: TEXT }}>{site}</span>
      <span className="inline-flex items-center rounded px-1.5 py-[1px] text-[10px]" style={{ background: "#F3F4F6", color: "#6B7280" }}>{lang}</span>
    </span>
  );
}

function DestStatusDot({ status }: { status: DestRow["status"] }) {
  const map = {
    synced: { color: "#137333", label: "Synced" },
    partial: { color: AMBER_TEXT, label: "Partial" },
    queued: { color: "#6B7280", label: "Queued" },
    in_progress: { color: BLUE, label: "In progress" },
  }[status];
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: TEXT }}>
      <span className="rounded-full" style={{ width: 6, height: 6, background: map.color }} />
      {map.label}
    </span>
  );
}

function ActivityRow({ e }: { e: ActivityEvent }) {
  const [open, setOpen] = useState(e.status === "running" || e.status === "partial" || e.status === "failed");
  const shownDest = e.destinations.slice(0, 2);
  const extra = e.destinations.length - shownDest.length;

  return (
    <div className="border-b" style={{ borderColor: "#F1F2F4" }}>
      <div className="px-5 py-4 hover:bg-[#FAFBFC]">
        <div className="flex items-start gap-3">
          <StatusIcon status={e.status} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[13px] font-semibold" style={{ color: TEXT }}>Rule propagation</span>
              <ActivityStatusBadge status={e.status} />
              <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide" style={{ background: "#F3F4F6", color: "#6B7280" }}>
                {e.mode}
              </span>
            </div>
            <div className="mt-1 text-[12px] text-[#6B7280]">
              Triggered by <span style={{ color: "#374151" }}>{e.user}</span>
              <span className="mx-1.5">·</span>
              {e.ruleCount} rules · {e.ruleType}
              <span className="mx-1.5">·</span>
              {e.timeAgo}
            </div>
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <SiteChip {...e.source} />
              <span className="text-[#9CA3AF]">→</span>
              {shownDest.map(d => <SiteChip key={d.site} site={d.site} env={d.env} lang={d.lang} />)}
              {extra > 0 && (
                <span className="text-[12px] font-medium" style={{ color: BLUE }}>+{extra} more</span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            <span className="text-[12px] text-[#6B7280]">{e.timestamp}</span>
            <a className="text-[12px] font-medium flex items-center gap-0.5" style={{ color: BLUE }} href="#">
              View details <ChevronRight size={12} />
            </a>
            <button onClick={() => setOpen(!open)} className="text-[#9CA3AF] hover:text-[#374151]">
              <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="px-5 pt-3 pb-5 bg-[#F7F8FA] border-t" style={{ borderColor: "#F1F2F4" }}>
          <div className="flex items-center gap-6 mb-3 text-[12px]">
            <div><span className="text-[#6B7280]">Rules propagated:</span> <span className="font-semibold" style={{ color: "#137333" }}>{e.totals.propagated}</span></div>
            <div><span className="text-[#6B7280]">Skipped:</span> <span className="font-semibold" style={{ color: "#6B7280" }}>{e.totals.skipped}</span></div>
            <div><span className="text-[#6B7280]">Failed:</span> <span className="font-semibold" style={{ color: "#B42318" }}>{e.totals.failed}</span></div>
          </div>
          <div className="bg-white rounded border overflow-hidden" style={{ borderColor: BORDER }}>
            <table className="w-full text-[12px]">
              <thead className="bg-[#F9FAFB] text-[11px] text-[#6B7280]">
                <tr className="text-left">
                  <th className="px-3 py-2 font-medium">Destination</th>
                  <th className="px-3 py-2 font-medium">Propagated</th>
                  <th className="px-3 py-2 font-medium">Skipped</th>
                  <th className="px-3 py-2 font-medium">Failed</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {e.destinations.map(d => (
                  <tr key={d.site} className="border-t" style={{ borderColor: "#F1F2F4" }}>
                    <td className="px-3 py-2"><SiteChip site={d.site} env={d.env} lang={d.lang} /></td>
                    <td className="px-3 py-2" style={{ color: TEXT }}>{d.propagated}</td>
                    <td className="px-3 py-2 text-[#6B7280]">{d.skipped}</td>
                    <td className="px-3 py-2" style={{ color: d.failed > 0 ? "#B42318" : "#6B7280" }}>{d.failed}</td>
                    <td className="px-3 py-2"><DestStatusDot status={d.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {e.message && (
            <div className="mt-3 flex items-start gap-1.5 text-[12px]" style={{ color: e.message.tone === "red" ? "#B42318" : AMBER_TEXT }}>
              {e.message.tone === "red" ? <XCircle size={13} className="mt-0.5" /> : <AlertTriangle size={13} className="mt-0.5" />}
              <span>{e.message.text}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]" style={{ borderColor: BORDER, background: "#F9FAFB", color: "#374151" }}>
      {label}
      {onRemove && <X size={11} className="cursor-pointer text-[#9CA3AF] hover:text-[#374151]" onClick={onRemove} />}
    </span>
  );
}

function ActivityHistoryScreen() {
  const today = ACTIVITY_EVENTS.filter(e => e.dateGroup === "today");
  const yesterday = ACTIVITY_EVENTS.filter(e => e.dateGroup === "yesterday");

  return (
    <div>
      <div className="bg-white border-b px-8 pt-6 pb-5" style={{ borderColor: BORDER }}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[20px] font-semibold" style={{ color: TEXT }}>Activity history</h1>
            <p className="text-[13px] text-[#6B7280] mt-0.5">Real-time tracking of all system activities and user interactions (showing last 15 days by default)</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded border" style={{ borderColor: BORDER, color: "#6B7280" }} title="Refresh"><RefreshCw size={14} /></button>
            <button className="p-1.5 rounded border" style={{ borderColor: BORDER, color: "#6B7280" }} title="Filter"><Filter size={14} /></button>
            <button className="flex items-center gap-1.5 rounded text-white text-[13px] font-medium px-3.5 py-2" style={{ background: BLUE }}>
              <Download size={13} /> Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b px-8 py-3 flex items-center justify-between gap-3" style={{ borderColor: BORDER }}>
        <div className="flex items-center gap-2 flex-wrap">
          <FilterChip label="Entity: Propagation" onRemove={() => {}} />
          <FilterChip label="Status: All" onRemove={() => {}} />
          <a className="text-[12px] font-medium ml-1" style={{ color: BLUE }} href="#">Clear filters</a>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[12px]" style={{ borderColor: BORDER, color: "#374151" }}>
            <Clock size={12} /> Last 15 days <ChevronDown size={12} />
          </button>
          <button className="flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[12px]" style={{ borderColor: BORDER, color: "#374151" }}>
            All entities <ChevronDown size={12} />
          </button>
        </div>
      </div>

      <div className="p-8 bg-[#F7F8FA]">
        <div className="bg-white rounded-md border" style={{ borderColor: BORDER }}>
          <div className="px-5 py-2.5 bg-[#F9FAFB] border-b text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]" style={{ borderColor: BORDER }}>
            Today — 1 Jul 2026
          </div>
          {today.map(e => <ActivityRow key={e.id} e={e} />)}

          <div className="px-5 py-2.5 bg-[#F9FAFB] border-b border-t text-[11px] font-semibold uppercase tracking-wide text-[#6B7280]" style={{ borderColor: BORDER }}>
            Yesterday — 30 Jun 2026
          </div>
          {yesterday.map(e => <ActivityRow key={e.id} e={e} />)}
        </div>
      </div>
    </div>
  );
}

// ---------- Multi-Language Propagation Flow (3-panel figma-style) ----------
function LangGroupChip({ small = false }: { small?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded font-medium"
      style={{
        background: "#F3EEFF",
        color: "#6D28D9",
        border: "1px solid #DDD0FB",
        padding: small ? "1px 6px" : "2px 8px",
        fontSize: small ? 10 : 11,
      }}
    >
      <Globe size={small ? 9 : 11} /> Language group
    </span>
  );
}

function MLSiteChip({ name, env, lang, small }: { name: string; env: "PROD" | "DEV"; lang: string; small?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md border bg-white"
      style={{ borderColor: BORDER, padding: small ? "2px 6px" : "3px 8px", fontSize: small ? 11 : 12 }}
    >
      <span
        className="inline-flex items-center rounded-sm font-semibold"
        style={{
          padding: "1px 4px",
          fontSize: 9,
          background: env === "PROD" ? "#E7F5EC" : AMBER_BG,
          color: env === "PROD" ? "#137333" : AMBER_TEXT,
        }}
      >
        {env}
      </span>
      <span style={{ color: TEXT }}>{name}</span>
      <span className="inline-flex items-center rounded px-1.5" style={{ background: "#F3F4F6", color: "#6B7280", fontSize: 10, paddingTop: 1, paddingBottom: 1 }}>{lang}</span>
    </span>
  );
}

function RuleTypeChip({ text, tone = "grey" }: { text: string; tone?: "grey" | "amber" }) {
  const st = tone === "amber"
    ? { bg: AMBER_BG, c: AMBER_TEXT, b: AMBER_BORDER }
    : { bg: "#F3F4F6", c: "#4B5563", b: "#E5E7EB" };
  return (
    <span className="inline-flex items-center rounded px-1.5 py-[1px] text-[10px] font-medium border"
      style={{ background: st.bg, color: st.c, borderColor: st.b }}>{text}</span>
  );
}

function StepConnector({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 min-w-[110px] px-2">
      <div className="flex items-center justify-center rounded-full text-white text-[12px] font-semibold"
        style={{ width: 26, height: 26, background: BLUE }}>{n}</div>
      <div className="text-[11px] text-[#6B7280] text-center leading-tight">{label}</div>
      <ChevronRight size={22} className="text-[#9CA3AF]" />
    </div>
  );
}

// --- Screen A: Create Language Group modal ---
function MLScreenCreateGroup() {
  const langSites = [
    { name: "columbia-en-us", env: "PROD" as const, lang: "EN·US", role: "Source" as const },
    { name: "fr-store", env: "PROD" as const, lang: "FR·EU", role: "Destination" as const },
    { name: "de-store", env: "PROD" as const, lang: "DE·EU", role: "Destination" as const },
    { name: "es-store", env: "PROD" as const, lang: "ES·EU", role: "Destination" as const },
  ];
  return (
    <div className="rounded-md border bg-white shadow-lg w-[480px]" style={{ borderColor: BORDER }}>
      <div className="flex items-center justify-between px-5 py-3.5 border-b" style={{ borderColor: BORDER }}>
        <h3 className="text-[15px] font-semibold" style={{ color: TEXT }}>Create group</h3>
        <X size={16} className="text-[#6B7280]" />
      </div>
      <div className="px-5 py-4 space-y-4">
        <div>
          <label className="text-[12px] font-medium text-[#374151]">Group Name</label>
          <input className="mt-1 w-full rounded border px-2.5 py-1.5 text-[13px] outline-none bg-white"
            style={{ borderColor: BORDER }} defaultValue="EU Sites" placeholder="e.g. EU Sites" />
        </div>

        {/* Language-aware toggle row */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-[12px] font-medium text-[#374151]">Language-aware group</label>
            <span className="inline-flex items-center rounded-full p-0.5" style={{ background: "#6D28D9", width: 32, height: 18 }}>
              <span className="block rounded-full bg-white" style={{ width: 14, height: 14, marginLeft: 14 }} />
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">
            When enabled, language-sensitive rules (Synonyms, Stemming, Stopwords, Concepts, Spellcheck) will be flagged before propagating to sites in this group.
          </p>
        </div>

        <div className="rounded p-2.5 flex items-start gap-2" style={{ background: "#F7F3FF", border: "1px solid #E4D7FB" }}>
          <Globe size={13} style={{ color: "#6D28D9" }} className="mt-0.5 shrink-0" />
          <p className="text-[11px] leading-snug" style={{ color: "#5B21B6" }}>
            This group will apply language-aware propagation rules automatically.
          </p>
        </div>

        <div>
          <label className="text-[12px] font-medium text-[#374151]">Select Sites</label>
          <div className="mt-1.5 rounded border bg-white flex items-center justify-between px-2.5 py-2" style={{ borderColor: BORDER }}>
            <span className="text-[12px] text-[#6B7280]">{langSites.length} sites selected</span>
            <ChevronDown size={14} className="text-[#9CA3AF]" />
          </div>
          <div className="mt-2 rounded border divide-y bg-white" style={{ borderColor: BORDER }}>
            {langSites.map(s => (
              <div key={s.name} className="flex items-center justify-between px-2.5 py-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="accent-[#6D28D9]" />
                  <MLSiteChip name={s.name} env={s.env} lang={s.lang} small />
                </div>
                <div className="flex rounded border overflow-hidden" style={{ borderColor: BORDER }}>
                  <span className="px-2 py-1 text-[10px] font-medium inline-flex items-center gap-1"
                    style={s.role === "Source"
                      ? { background: "#E7F5EC", color: "#137333" }
                      : { color: "#6B7280" }}>
                    <ArrowUp size={9} /> Source
                  </span>
                  <span className="px-2 py-1 text-[10px] font-medium inline-flex items-center gap-1"
                    style={s.role === "Destination"
                      ? { background: "#E6EFFB", color: "#1E40AF", fontWeight: 600 }
                      : { color: "#6B7280" }}>
                    <ArrowDown size={9} /> Destination
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 border-t px-5 py-3" style={{ borderColor: BORDER }}>
        <button className="text-[13px] text-[#6B7280]">Cancel</button>
        <button className="rounded text-white text-[13px] font-semibold px-4 py-2" style={{ background: BLUE }}>Create group</button>
      </div>
    </div>
  );
}

// --- Shared: preflight destinations row ---
function MLDestRow() {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-[11px] text-[#6B7280]">Propagating to:</span>
      <MLSiteChip name="fr-store" env="PROD" lang="FR·EU" small />
      <MLSiteChip name="de-store" env="PROD" lang="DE·EU" small />
      <MLSiteChip name="es-store" env="PROD" lang="ES·EU" small />
    </div>
  );
}

// --- Screen B: Propagation modal with pre-flight (skip state) ---
function MLScreenPreflight() {
  return (
    <div className="rounded-md border bg-white shadow-lg w-[480px]" style={{ borderColor: BORDER }}>
      <div className="flex items-start justify-between px-5 py-3.5 border-b" style={{ borderColor: BORDER }}>
        <div>
          <h3 className="text-[15px] font-semibold" style={{ color: TEXT }}>Propagate rules</h3>
          <p className="text-[11.5px] text-[#6B7280] mt-0.5">12 rules selected · Promotions</p>
        </div>
        <X size={16} className="text-[#6B7280]" />
      </div>

      <div className="px-5 py-4 space-y-4">
        <div>
          <label className="text-[12px] font-medium text-[#374151]">Select Sites</label>
          <div className="mt-1 rounded border bg-white flex items-center justify-between px-2.5 py-2" style={{ borderColor: BORDER }}>
            <span className="text-[12px] text-[#9CA3AF]">Select sites…</span>
            <ChevronDown size={14} className="text-[#9CA3AF]" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: BORDER }} />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">OR</span>
          <div className="flex-1 h-px" style={{ background: BORDER }} />
        </div>

        <div>
          <label className="text-[12px] font-medium text-[#374151]">Select Site Group</label>
          <div className="mt-1 rounded border bg-white flex items-center justify-between px-2.5 py-2" style={{ borderColor: BORDER }}>
            <div className="flex items-center gap-2">
              <Globe size={13} style={{ color: "#6D28D9" }} />
              <span className="text-[13px]" style={{ color: TEXT }}>EU Sites</span>
              <LangGroupChip small />
            </div>
            <ChevronDown size={14} className="text-[#9CA3AF]" />
          </div>
        </div>

        <div>
          <div className="text-[12px] font-medium text-[#374151] mb-1.5">If a rule already exists on a target site</div>
          <div className="flex items-center gap-4 text-[12px]">
            <label className="inline-flex items-center gap-1.5"><input type="radio" defaultChecked className="accent-[#2E75B6]" /> Override</label>
            <label className="inline-flex items-center gap-1.5"><input type="radio" className="accent-[#2E75B6]" /> Skip</label>
            <span className="ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: "#F3F4F6", color: "#4B5563" }}>Override</span>
          </div>
        </div>

        {/* Pre-flight panel */}
        <div className="rounded-[10px] p-3" style={{ background: "#F0F4FF", border: "1px solid #D6E0FB" }}>
          <div className="text-[12px] font-semibold mb-2" style={{ color: TEXT }}>Propagation preview</div>

          <div className="flex items-start justify-between gap-3 py-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center justify-center rounded-full" style={{ width: 18, height: 18, background: "#E7F5EC" }}>
                <Check size={11} style={{ color: "#137333" }} />
              </div>
              <span className="text-[12px]" style={{ color: TEXT }}>9 rules will propagate</span>
            </div>
            <div className="flex items-center gap-1 flex-wrap justify-end">
              <RuleTypeChip text="Promotions" />
              <RuleTypeChip text="Facets" />
              <RuleTypeChip text="Banners" />
            </div>
          </div>

          <div className="flex items-start justify-between gap-3 py-1.5 border-t" style={{ borderColor: "#D6E0FB" }}>
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center justify-center rounded-full" style={{ width: 18, height: 18, background: AMBER_BG }}>
                <AlertTriangle size={11} style={{ color: AMBER_TEXT }} />
              </div>
              <span className="text-[12px]" style={{ color: TEXT }}>3 rules are language-sensitive and will be skipped</span>
            </div>
            <div className="flex items-center gap-1 flex-wrap justify-end">
              <RuleTypeChip text="Synonyms" tone="amber" />
              <RuleTypeChip text="Stemming" tone="amber" />
              <RuleTypeChip text="Stopwords" tone="amber" />
            </div>
          </div>

          <div className="pl-6 pt-1">
            <a className="text-[11px] font-medium cursor-pointer" style={{ color: AMBER_TEXT }}>
              Propagate these anyway →
            </a>
          </div>

          <div className="pt-2.5 mt-2 border-t" style={{ borderColor: "#D6E0FB" }}>
            <MLDestRow />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 border-t px-5 py-3" style={{ borderColor: BORDER }}>
        <button className="rounded text-[13px] text-[#374151] px-3 py-2">Run all 12 anyway</button>
        <button className="rounded text-white text-[13px] font-semibold px-4 py-2 inline-flex items-center gap-1.5" style={{ background: BLUE }}>
          <Send size={13} /> Run 9 propagation
        </button>
      </div>
    </div>
  );
}

// --- Screen C: Pre-flight expanded (override) ---
function MLScreenOverride() {
  return (
    <div className="rounded-md border bg-white shadow-lg w-[480px]" style={{ borderColor: BORDER }}>
      <div className="flex items-start justify-between px-5 py-3.5 border-b" style={{ borderColor: BORDER }}>
        <div>
          <h3 className="text-[15px] font-semibold" style={{ color: TEXT }}>Propagate rules</h3>
          <p className="text-[11.5px] text-[#6B7280] mt-0.5">12 rules selected · Promotions</p>
        </div>
        <X size={16} className="text-[#6B7280]" />
      </div>

      <div className="px-5 py-4 space-y-4">
        <div>
          <label className="text-[12px] font-medium text-[#374151]">Select Site Group</label>
          <div className="mt-1 rounded border bg-white flex items-center justify-between px-2.5 py-2" style={{ borderColor: BORDER }}>
            <div className="flex items-center gap-2">
              <Globe size={13} style={{ color: "#6D28D9" }} />
              <span className="text-[13px]" style={{ color: TEXT }}>EU Sites</span>
              <LangGroupChip small />
            </div>
            <ChevronDown size={14} className="text-[#9CA3AF]" />
          </div>
        </div>

        <div>
          <div className="text-[12px] font-medium text-[#374151] mb-1.5">If a rule already exists on a target site</div>
          <div className="flex items-center gap-4 text-[12px]">
            <label className="inline-flex items-center gap-1.5"><input type="radio" defaultChecked className="accent-[#2E75B6]" /> Override</label>
            <label className="inline-flex items-center gap-1.5"><input type="radio" className="accent-[#2E75B6]" /> Skip</label>
            <span className="ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: "#F3F4F6", color: "#4B5563" }}>Override</span>
          </div>
        </div>

        {/* Pre-flight panel — override state */}
        <div className="rounded-[10px] p-3" style={{ background: "#F0F4FF", border: "1px solid #D6E0FB" }}>
          <div className="text-[12px] font-semibold mb-2" style={{ color: TEXT }}>Propagation preview</div>

          <div className="flex items-start justify-between gap-3 py-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center justify-center rounded-full" style={{ width: 18, height: 18, background: "#E7F5EC" }}>
                <Check size={11} style={{ color: "#137333" }} />
              </div>
              <span className="text-[12px]" style={{ color: TEXT }}>12 rules will propagate</span>
            </div>
            <div className="flex items-center gap-1 flex-wrap justify-end">
              <RuleTypeChip text="Promotions" />
              <RuleTypeChip text="Facets" />
              <RuleTypeChip text="Banners" />
              <RuleTypeChip text="Synonyms" tone="amber" />
              <RuleTypeChip text="Stemming" tone="amber" />
              <RuleTypeChip text="Stopwords" tone="amber" />
            </div>
          </div>

          <div className="mt-2 flex items-start gap-2 rounded border p-2" style={{ background: AMBER_BG, borderColor: AMBER_BORDER }}>
            <AlertTriangle size={13} style={{ color: AMBER_TEXT }} className="mt-0.5 shrink-0" />
            <div className="text-[11px] leading-snug" style={{ color: AMBER_TEXT }}>
              <b>Language-sensitive rules included.</b> Synonyms, Stemming and Stopwords may not work correctly on FR, DE, ES sites. You're responsible for verifying accuracy.
            </div>
          </div>

          <div className="pt-2">
            <a className="text-[11px] text-[#6B7280] cursor-pointer">← Exclude language-sensitive rules</a>
          </div>

          <div className="pt-2.5 mt-2 border-t" style={{ borderColor: "#D6E0FB" }}>
            <MLDestRow />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 border-t px-5 py-3" style={{ borderColor: BORDER }}>
        <button className="rounded text-white text-[13px] font-semibold px-4 py-2 inline-flex items-center gap-1.5" style={{ background: BLUE }}>
          <Send size={13} /> Run 12 propagation
        </button>
      </div>
    </div>
  );
}

function MLGroupCard({ name, sites, langAware }: { name: string; sites: { name: string; env: "PROD" | "DEV"; lang: string; role: "Source" | "Destination" }[]; langAware: boolean }) {
  return (
    <div className="rounded-lg border bg-white p-3.5 w-[260px]" style={{ borderColor: BORDER }}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-[13px] font-semibold" style={{ color: TEXT }}>{name}</div>
        {langAware ? (
          <LangGroupChip small />
        ) : (
          <span className="inline-flex items-center rounded font-medium px-1.5 py-[2px] text-[10px]"
            style={{ background: "#E6EFFB", color: "#1E40AF", border: "1px solid #C7DBF5" }}>
            Site group
          </span>
        )}
      </div>
      <div className="text-[11px] text-[#6B7280] mb-2">{sites.length} sites</div>
      <div className="space-y-1.5">
        {sites.map(s => (
          <div key={s.name} className="flex items-center justify-between text-[11px]">
            <span style={{ color: TEXT }}>{s.name}</span>
            <span className="inline-flex items-center gap-1 rounded px-1.5 py-[1px] text-[10px] font-medium"
              style={s.role === "Source"
                ? { background: "#E7F5EC", color: "#137333" }
                : { background: "#E6EFFB", color: "#1E40AF" }}>
              {s.role === "Source" ? <ArrowUp size={9} /> : <ArrowDown size={9} />} {s.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MultiLangFlow() {
  const naSites = [
    { name: "columbia-en-us", env: "PROD" as const, lang: "EN·US", role: "Source" as const },
    { name: "columbia-en-ca", env: "PROD" as const, lang: "EN·CA", role: "Destination" as const },
    { name: "columbia-en-mx", env: "PROD" as const, lang: "EN·MX", role: "Destination" as const },
  ];
  const euSites = [
    { name: "columbia-en-us", env: "PROD" as const, lang: "EN·US", role: "Source" as const },
    { name: "fr-store", env: "PROD" as const, lang: "FR·EU", role: "Destination" as const },
    { name: "de-store", env: "PROD" as const, lang: "DE·EU", role: "Destination" as const },
    { name: "es-store", env: "PROD" as const, lang: "ES·EU", role: "Destination" as const },
  ];
  return (
    <div className="mx-auto max-w-[1440px] border rounded-md bg-white p-6 overflow-x-auto space-y-8" style={{ borderColor: BORDER }}>
      <div className="flex items-start gap-2 min-w-[1640px]">
        <div className="flex flex-col items-center">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">Screen 1 · Create language-aware group</div>
          <MLScreenCreateGroup />
        </div>
        <StepConnector n={2} label="Select group, preview rules" />
        <div className="flex flex-col items-center">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">Screen 2 · Preview language-sensitive rules</div>
          <MLScreenPreflight />
        </div>
        <StepConnector n={3} label="Override if needed" />
        <div className="flex flex-col items-center">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">Screen 3 · Override state</div>
          <MLScreenOverride />
        </div>
      </div>

      {/* Group card comparison on Site Groups tab */}
      <div className="border-t pt-6" style={{ borderColor: BORDER }}>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">Site Groups tab · Regular vs Language-aware</div>
        <div className="flex items-start gap-4 flex-wrap">
          <MLGroupCard name="NA Sites" sites={naSites} langAware={false} />
          <MLGroupCard name="EU Sites" sites={euSites} langAware={true} />
        </div>
      </div>
    </div>
  );
}

// ---------- Screen 6: Site Cloning Summary ----------
type SummaryDest = {
  site: string; env: "PROD" | "DEV"; lang: string;
  propagated: number; skipped: number; failed: number;
  status: "synced" | "partial" | "failed" | "in_progress";
  reasons?: { rule: string; msg: string; deepLink: string }[];
};

const SUMMARY_DESTS: SummaryDest[] = [
  { site: "fr-store", env: "PROD", lang: "FR·FR", propagated: 5, skipped: 0, failed: 1, status: "partial",
    reasons: [{ rule: "rain jacket", msg: "Collection summer-sale not found on destination", deepLink: "Collections" }] },
  { site: "de-store", env: "PROD", lang: "DE·DE", propagated: 6, skipped: 0, failed: 0, status: "synced" },
  { site: "es-store", env: "PROD", lang: "ES·ES", propagated: 4, skipped: 0, failed: 2, status: "failed",
    reasons: [
      { rule: "fleece", msg: "Segment VIP Customers not found on destination", deepLink: "Segments" },
      { rule: "waterproof boots", msg: "Field type mismatch on product_group_id", deepLink: "Fields" },
    ] },
];

function SiteCloningSummary() {
  const [progress, setProgress] = useState(35);
  const [open, setOpen] = useState<string | null>("es-store");
  useEffect(() => {
    if (progress >= 100) return;
    const t = setInterval(() => setProgress(p => Math.min(100, p + 5)), 700);
    return () => clearInterval(t);
  }, [progress]);
  const totals = SUMMARY_DESTS.reduce(
    (a, d) => ({ p: a.p + d.propagated, s: a.s + d.skipped, f: a.f + d.failed }),
    { p: 0, s: 0, f: 0 }
  );
  return (
    <div className="px-8 py-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[12px] text-[#6B7280] mb-1">Merchandising / Activity history /</div>
          <h1 className="text-[20px] font-semibold" style={{ color: TEXT }}>Site cloning summary</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Live progress of your propagation job.</p>
        </div>
        <div className="flex items-center gap-2">
          {totals.f > 0 && (
            <button className="rounded border bg-white text-[13px] font-medium px-3 py-2 inline-flex items-center gap-1.5" style={{ borderColor: BLUE, color: BLUE }}>
              <RefreshCw size={13} /> Retry failed rules
            </button>
          )}
          <button className="rounded border bg-white text-[13px] font-medium px-3 py-2 inline-flex items-center gap-1.5" style={{ borderColor: BORDER, color: TEXT }}>
            <Download size={13} /> Export report
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="rounded border bg-white p-4 mb-4" style={{ borderColor: BORDER }}>
        <div className="flex items-center justify-between mb-2 text-[13px]">
          <div className="font-semibold" style={{ color: TEXT }}>
            {progress < 100 ? "Propagation in progress" : "Propagation complete"}
          </div>
          <div className="text-[12px]" style={{ color: BLUE }}>{progress}%</div>
        </div>
        <div className="h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
          <div className="h-full transition-all" style={{ width: `${progress}%`, background: BLUE }} />
        </div>
      </div>

      {/* Summary counts */}
      <div className="grid grid-cols-5 gap-3 mb-4">
        {[
          { l: "Rules propagated", v: totals.p, c: "#137333" },
          { l: "Skipped",          v: totals.s, c: "#6B7280" },
          { l: "Failed",           v: totals.f, c: "#B42318" },
          { l: "Dependencies",     v: 9,        c: TEXT },
          { l: "Total",            v: totals.p + totals.s + totals.f, c: TEXT },
        ].map(x => (
          <div key={x.l} className="rounded border bg-white p-3" style={{ borderColor: BORDER }}>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wide">{x.l}</div>
            <div className="text-[20px] font-semibold mt-1" style={{ color: x.c }}>{x.v}</div>
          </div>
        ))}
      </div>

      {/* Destination breakdown */}
      <div className="rounded border bg-white overflow-hidden" style={{ borderColor: BORDER }}>
        <div className="px-4 py-3 border-b text-[13px] font-semibold" style={{ borderColor: BORDER, color: TEXT }}>
          Destination breakdown
        </div>
        <table className="w-full text-[12.5px]">
          <thead className="bg-[#F9FAFB] text-[11px] text-[#6B7280]">
            <tr className="text-left">
              <th className="px-4 py-2 font-medium">Destination</th>
              <th className="px-3 py-2 font-medium">Propagated</th>
              <th className="px-3 py-2 font-medium">Skipped</th>
              <th className="px-3 py-2 font-medium">Failed</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {SUMMARY_DESTS.map(d => (
              <React.Fragment key={d.site}>
                <tr className="border-t" style={{ borderColor: "#F1F2F4" }}>
                  <td className="px-4 py-2.5"><SiteChip site={d.site} env={d.env} lang={d.lang} /></td>
                  <td className="px-3 py-2.5" style={{ color: TEXT }}>{d.propagated}</td>
                  <td className="px-3 py-2.5 text-[#6B7280]">{d.skipped}</td>
                  <td className="px-3 py-2.5" style={{ color: d.failed > 0 ? "#B42318" : "#6B7280" }}>{d.failed}</td>
                  <td className="px-3 py-2.5"><DestStatusDot status={d.status === "failed" ? "partial" : d.status} /></td>
                  <td className="px-3 py-2.5 text-right">
                    {d.reasons && (
                      <button onClick={() => setOpen(open === d.site ? null : d.site)} className="text-[#6B7280] hover:text-[#374151]">
                        <ChevronDown size={14} style={{ transform: open === d.site ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />
                      </button>
                    )}
                  </td>
                </tr>
                {open === d.site && d.reasons && (
                  <tr className="bg-[#FAFBFC]">
                    <td colSpan={6} className="px-6 py-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7280] mb-2">Failed rules on {d.site}</div>
                      <div className="space-y-1.5">
                        {d.reasons.map(r => (
                          <div key={r.rule} className="flex items-start justify-between gap-3 rounded border bg-white px-3 py-2" style={{ borderColor: BORDER }}>
                            <div className="text-[12px]">
                              <span className="font-semibold" style={{ color: TEXT }}>{r.rule}</span>
                              <span className="ml-2" style={{ color: "#B42318" }}>{r.msg}</span>
                            </div>
                            <a href="#" className="inline-flex items-center gap-1 text-[12px] font-medium shrink-0" style={{ color: BLUE }}>
                              → Go to {r.deepLink} <ExternalLink size={11} />
                            </a>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========== CONFIRMATION PAGE (the only screen we design) ==========
// Audience-group style rail + single canvas holding every destination site.
// Selecting a site key or a dependency in the rail auto zooms/pans to that node.

type EntKind = "site" | "promotion" | "collection" | "segment" | "facet" | "field";
type Sev = "warning" | "error";
const KIND_META: Record<EntKind, { tone: string; icon: React.ReactNode; label: string }> = {
  site:       { tone: "tone-blue",   icon: <Globe size={15} />,             label: "Site" },
  promotion:  { tone: "tone-purple", icon: <Radio size={15} />,             label: "Rules" },
  collection: { tone: "tone-orange", icon: <Boxes size={15} />,             label: "Collections" },
  segment:    { tone: "tone-teal",   icon: <Users size={15} />,             label: "Segments" },
  facet:      { tone: "tone-green",  icon: <SlidersHorizontal size={15} />, label: "Facets" },
  field:      { tone: "tone-orange", icon: <Tag size={15} />,               label: "Field properties" },
};

type ConfSite = {
  key: string; env: "PROD" | "DEV"; lang: string; region: string;
  counts: { promotions: number; collections: number; segments: number; facets: number; fields: number };
  warns?: Partial<Record<EntKind, Sev>>;
};
const CONF_SITES: ConfSite[] = [
  { key: "us-nike-store", env: "PROD", lang: "EN", region: "US",
    counts: { promotions: 23, collections: 8, segments: 32, facets: 5, fields: 5 },
    warns: { collection: "warning" } },
  { key: "eu-nike-store", env: "PROD", lang: "FR", region: "EU",
    counts: { promotions: 18, collections: 6, segments: 20, facets: 4, fields: 3 },
    warns: { field: "error", promotion: "error" } },
  { key: "jp-nike-store", env: "PROD", lang: "JA", region: "APAC",
    counts: { promotions: 12, collections: 4, segments: 15, facets: 3, fields: 2 } },
  { key: "ca-nike-dev", env: "DEV", lang: "EN", region: "NA",
    counts: { promotions: 9, collections: 3, segments: 10, facets: 2, fields: 1 } },
];

const DEP_DEFS: { kind: EntKind; label: string; key: keyof ConfSite["counts"] }[] = [
  { kind: "promotion", label: "Rules", key: "promotions" },
  { kind: "collection", label: "Collections", key: "collections" },
  { kind: "segment", label: "Segments", key: "segments" },
  { kind: "facet", label: "Facets", key: "facets" },
  { kind: "field", label: "Field properties", key: "fields" },
];
const bucketsOf = (s: ConfSite) =>
  DEP_DEFS.map(d => ({ id: `${s.key}:${d.kind}`, kind: d.kind, label: d.label, count: s.counts[d.key] }));
const confTotal = (s: ConfSite) => DEP_DEFS.reduce((n, d) => n + s.counts[d.key], 0);
const siteSeverity = (s: ConfSite): "clean" | Sev => {
  const v = Object.values(s.warns ?? {});
  return v.includes("error") ? "error" : v.includes("warning") ? "warning" : "clean";
};
const warnMessage = (kind: EntKind, sev: Sev) =>
  sev === "error"
    ? kind === "field"
      ? "This attribute isn't in the destination catalog — the rule will fail. A feed upload and re-index are required."
      : "This rule depends on a missing attribute and will fail on the destination."
    : kind === "segment"
      ? "A segment with this name already exists on the destination — user data and attributes may differ."
      : "An item with this name already exists on the destination — products may differ from your source.";

// Sample named items for the DETAILED view (3rd level under each bucket).
// Dummy dependency data modeled on a clothing-ecommerce brand (Nike-style multi-region stores).
const DETAIL: Record<string, Partial<Record<EntKind, { name: string; warn?: Sev }[]>>> = {
  "us-nike-store": {
    promotion: [
      { name: "rain jacket boost" },
      { name: "waterproof boots promo" },
      { name: "fleece collection push" },
      { name: "holiday gift guide" },
    ],
    collection: [
      { name: "summer-sale" },
      { name: "clearance", warn: "warning" },
      { name: "winter-outerwear" },
      { name: "kids-new-arrivals" },
    ],
    segment: [
      { name: "VIP Customers" },
      { name: "Logged-in users" },
      { name: "Cart abandoners" },
      { name: "Newsletter subscribers" },
    ],
    facet: [
      { name: "Size" },
      { name: "Color" },
      { name: "Price Range" },
      { name: "Fit" },
    ],
    field: [
      { name: "brand_facet" },
      { name: "material_type" },
      { name: "care_instructions" },
    ],
  },
  "eu-nike-store": {
    promotion: [
      { name: "down jacket relaunch", warn: "error" },
      { name: "trail runners spotlight" },
    ],
    collection: [
      { name: "winter-2025" },
      { name: "eu-exclusive-drops" },
    ],
    segment: [
      { name: "EU VIP Customers" },
      { name: "Newsletter FR subscribers" },
    ],
    facet: [
      { name: "Size (EU)" },
      { name: "Color" },
    ],
    field: [
      { name: "v_ring", warn: "error" },
      { name: "size_chart_eu" },
    ],
  },
  "jp-nike-store": {
    promotion: [
      { name: "sakura collection launch" },
      { name: "uniform week promo" },
    ],
    collection: [
      { name: "jp-exclusive" },
      { name: "spring-2025" },
    ],
    segment: [
      { name: "JP Loyalty Members" },
      { name: "App-only users" },
    ],
    facet: [
      { name: "Size (JP)" },
      { name: "Color" },
    ],
    field: [
      { name: "fit_type" },
      { name: "fabric_origin" },
    ],
  },
  "ca-nike-dev": {
    promotion: [{ name: "snow boots winter push" }],
    collection: [{ name: "ca-test-collection" }],
    segment: [{ name: "QA test segment" }],
    facet: [{ name: "Size" }],
    field: [{ name: "test_attr" }],
  },
};

type CNode = { id: string; kind: EntKind; title: string; sub: string; warn?: Sev; leaf?: boolean; idNum?: number; children?: CNode[] };

function detailChildren(site: ConfSite, b: { id: string; kind: EntKind; label: string; count: number }): CNode[] {
  const items = DETAIL[site.key]?.[b.kind] ?? [{ name: `${b.label.replace(/s$/, "")} 1` }, { name: `${b.label.replace(/s$/, "")} 2` }];
  return items.map((it, i) => ({
    id: `${b.id}:${i}`, kind: b.kind, title: it.name, sub: KIND_META[b.kind].label.replace(/s$/, ""), warn: it.warn,
    leaf: true, idNum: 700 + (i * 37 + b.kind.length * 11) % 290,
  }));
}

function buildRoots(): CNode[] {
  return CONF_SITES.map(s => ({
    id: s.key, kind: "site", title: s.key, sub: `${confTotal(s)} entities`,
    warn: s.warns ? (siteSeverity(s) === "clean" ? undefined : (siteSeverity(s) as Sev)) : undefined,
    children: bucketsOf(s).map(b => ({
      id: b.id, kind: b.kind, title: b.label, sub: `${b.count} ${b.label.toLowerCase()}`,
      warn: s.warns?.[b.kind],
      children: detailChildren(s, b),
    })),
  }));
}

function WarnBadge({ sev, size = 13 }: { sev: Sev; size?: number }) {
  return sev === "error"
    ? <XCircle size={size} color="#DC2626" />
    : <AlertTriangle size={size} color="#D97706" />;
}

function ConfCard({
  node, big, selected, resolution, register, onClick,
}: {
  node: CNode; big?: boolean; selected: boolean; resolution?: "skip" | "override";
  register: (id: string, el: HTMLElement | null) => void; onClick: () => void;
}) {
  const meta = KIND_META[node.kind];
  const warn = resolution ? undefined : node.warn;                       // resolved → stop flagging/blinking
  const blink = warn === "error" ? "error-blink" : warn === "warning" ? "warn-blink" : "";
  const tone = node.leaf ? (warn ? meta.tone : "tone-blue") : meta.tone;
  const icon = node.leaf ? <FileText size={15} /> : meta.icon;
  const badge = resolution === "skip" ? <Ban size={13} color="#9CA3AF" />
    : resolution === "override" ? <RefreshCw size={13} color={BLUE} />
    : warn ? <WarnBadge sev={warn} /> : null;
  const badgeTone = resolution === "skip" ? "badge-neutral"
    : resolution === "override" ? "badge-info"
    : warn === "error" ? "badge-error"
    : warn === "warning" ? "badge-warning"
    : "badge-neutral";
  return (
    <button
      ref={(el) => register(node.id, el)}
      className={`oj-card ${tone} ${node.leaf ? "dep-node" : ""} ${selected ? "selected" : ""} ${blink} ${resolution === "skip" ? "dimmed" : ""}`}
      style={big ? { minWidth: 210, padding: "12px 16px" } : undefined}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <span className="oj-icon" style={big ? { width: 34, height: 34 } : undefined}>{icon}</span>
      <span className="oj-card-text">
        <strong style={big ? { fontSize: 13.5 } : undefined}>{node.title}</strong>
        {node.leaf && node.idNum ? <span>ID: {node.idNum} · {node.sub}</span> : node.sub && <span>{node.sub}</span>}
      </span>
      {badge && <span className={`oj-badge ${badgeTone}`}>{badge}</span>}
    </button>
  );
}

// recursive canvas node
function CanvasNode({
  node, selectedId, actionId, res, register, regSub, onPick, onResolve, onClear,
}: {
  node: CNode; selectedId: string; actionId: string | null; res: Record<string, "skip" | "override">;
  register: (id: string, el: HTMLElement | null) => void;
  regSub: (id: string, el: HTMLElement | null) => void;
  onPick: (id: string) => void;
  onResolve: (id: string, action: "skip" | "override") => void;
  onClear: (id: string) => void;
}) {
  const resolution = res[node.id];
  const warn = resolution ? undefined : node.warn;
  const selected = selectedId === node.id;
  const showActions = actionId === node.id;
  const childLayout = node.kind === "site" ? "row" : "col";
  return (
    <div className="oj-subtree" ref={(el) => regSub(node.id, el)}>
      <ConfCard node={node} big={node.kind === "site"} selected={selected} resolution={resolution} register={register} onClick={() => onPick(node.id)} />
      {showActions && warn && node.kind !== "site" && (
        <div className="oj-node-actions text-[11.5px]">
          <div className="flex items-start gap-1.5 mb-2"
            style={warn === "error" ? { color: "#B42318" } : { color: AMBER_TEXT }}>
            <WarnBadge sev={warn} size={12} />
            <span className="leading-snug">{warnMessage(node.kind, warn)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex-1 inline-flex items-center justify-center gap-1 rounded border text-[11.5px] font-medium py-1"
              style={{ borderColor: BORDER, color: TEXT }} onClick={(e) => { e.stopPropagation(); onResolve(node.id, "skip"); }}>
              <Ban size={11} /> Skip
            </button>
            <button className="flex-1 inline-flex items-center justify-center gap-1 rounded text-white text-[11.5px] font-medium py-1"
              style={{ background: BLUE }} onClick={(e) => { e.stopPropagation(); onResolve(node.id, "override"); }}>
              <RefreshCw size={11} /> Override
            </button>
          </div>
        </div>
      )}
      {showActions && resolution && node.kind !== "site" && (
        <div className="oj-node-actions text-[11.5px] flex items-center justify-between" style={{ color: "#6B7280" }}>
          <span>Resolved: <b style={{ color: TEXT }}>{resolution}</b></span>
          <button className="font-medium" style={{ color: BLUE }}
            onClick={(e) => { e.stopPropagation(); onClear(node.id); }}>Undo</button>
        </div>
      )}
      {node.children && node.children.length > 0 && (
        <div className={childLayout === "row" ? "oj-children" : "oj-deps"}>
          {node.children.map(c => (
            <CanvasNode key={c.id} node={c} selectedId={selectedId} actionId={actionId} res={res} register={register} regSub={regSub} onPick={onPick} onResolve={onResolve} onClear={onClear} />
          ))}
        </div>
      )}
    </div>
  );
}

// Site header uses p-3 (12px) padding before a 30px status icon — its exact center
// is the anchor point every sub-rail connector below must align to.
const SITE_ICON_CENTER_X = 12 + 30 / 2;
// Row content is py-1.5 (6px) padding, then the title line (given an explicit 18px line-height
// below). The rail must land on the title's own center, not the row's center — the row is taller
// than the title alone because a second (subtitle) line sits underneath it.
const ROW_TITLE_LINE_HEIGHT = 18;
const ROW_TICK_Y = 6 + ROW_TITLE_LINE_HEIGHT / 2;

// ---- Audience-group style rail (single-open accordion) ----
function AudienceRail({
  activeId, openSite, onPickSite, onPickChild,
}: {
  activeId: string; openSite: string | null;
  onPickSite: (k: string) => void; onPickChild: (id: string, siteKey: string) => void;
}) {
  const statusTone = (sev: "clean" | Sev) => sev === "clean"
    ? { icon: <CheckCircle2 size={17} color="#16A34A" />, bg: "#E7F5EC" }
    : sev === "warning"
      ? { icon: <AlertTriangle size={17} color="#D97706" />, bg: "#FEF3E2" }
      : { icon: <XCircle size={17} color="#DC2626" />, bg: "rgba(240,92,92,0.2)" };
  return (
    <div className="w-[420px] shrink-0 border-r bg-white overflow-y-auto" style={{ borderColor: BORDER }}>
      <div className="p-4">
        <h3 className="text-[15px] font-semibold" style={{ color: TEXT }}>Destination sites</h3>
        <p className="text-[12.5px] text-[#6B7280] mt-0.5">Select a site or a dependency to focus it on the canvas.</p>
      </div>
      <div className="px-3 pb-4 space-y-2.5">
        {CONF_SITES.map(s => {
          const isOpen = openSite === s.key;
          const sev = siteSeverity(s);
          const st = statusTone(sev);
          const siteActive = activeId === s.key;
          const childActive = activeId.startsWith(`${s.key}:`);
          return (
            <div key={s.key} className="rounded-lg overflow-hidden transition-colors"
              style={{
                background: isOpen ? "#F6F9FF" : "#fff",
                border: `1.5px solid ${isOpen ? "#DBE7FF" : siteActive || childActive ? BLUE : BORDER}`,
              }}
            >
              <button
                onClick={() => onPickSite(s.key)}
                className="w-full flex items-center justify-between gap-3 p-3 text-left"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="flex items-center justify-center rounded-md shrink-0" style={{ width: 30, height: 30, background: st.bg }}>
                    {st.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[15px] font-bold truncate" style={{ color: BLUE }}>{s.key}</div>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      <EnvTagSmall env={s.env} />
                      <span className="text-[11.5px] font-bold" style={{ color: "#6B7280" }}>{s.lang}</span>
                      <span className="text-[11.5px] font-bold" style={{ color: "#6B7280" }}>{s.region}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[15px] font-bold tabular-nums" style={{ color: BLUE }}>
                    {confTotal(s)}
                  </span>
                  <ChevronDown size={16} className="text-[#9CA3AF]" style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />
                </div>
              </button>

              {isOpen && (() => {
                const buckets = bucketsOf(s);
                return (
                  <div className="pb-1.5 pr-3">
                    <div className="flex flex-col">
                      {buckets.map((b, i) => {
                        const active = activeId === b.id;
                        const w = s.warns?.[b.kind];
                        const titleColor = w === "error" ? "#F05C5C" : w === "warning" ? "#B45309" : "#17173A";
                        const isLast = i === buckets.length - 1;
                        // Rail tick ends at SITE_ICON_CENTER_X + 15 (the connector column's right edge) —
                        // the highlight should start ~6px before that, never reaching back over the rail itself.
                        const highlightLeft = SITE_ICON_CENTER_X + 15 - 6;
                        return (
                          <button key={b.id} onClick={() => onPickChild(b.id, s.key)}
                            className="group relative flex items-stretch text-left rounded-md"
                          >
                            <span
                              className={`absolute inset-y-0 rounded-md transition-colors ${active ? "" : "bg-transparent group-hover:bg-[#F3F6FB]"}`}
                              style={{ left: highlightLeft, right: 4, background: active ? "rgba(46,117,182,0.08)" : undefined }}
                            />
                            {/* Tree connector: x anchored to the parent site icon's center; y anchored to the
                                title text's own center (ROW_TICK_Y), not the row's midpoint. */}
                            <span className="relative shrink-0" style={{ width: SITE_ICON_CENTER_X + 15 }}>
                              <span className="absolute w-px" style={{ left: SITE_ICON_CENTER_X, top: 0, height: ROW_TICK_Y, background: "#CCCCCC" }} />
                              {!isLast && (
                                <span className="absolute w-px" style={{ left: SITE_ICON_CENTER_X, top: ROW_TICK_Y, bottom: 0, background: "#CCCCCC" }} />
                              )}
                              <span className="absolute h-px -translate-y-1/2" style={{ left: SITE_ICON_CENTER_X, top: ROW_TICK_Y, width: 15, background: "#CCCCCC" }} />
                            </span>
                            <span className="relative flex-1 min-w-0 flex items-center justify-between gap-2 py-1.5 pr-1" style={{ marginLeft: 4 }}>
                              <span className="min-w-0">
                                <span className="block text-[14px] font-bold" style={{ color: active ? BLUE : titleColor, lineHeight: `${ROW_TITLE_LINE_HEIGHT}px` }}>{b.label}</span>
                                <span className="block text-[12px] font-medium" style={{ color: "#6F6F8D", lineHeight: "16px" }}>{b.count} {b.label.toLowerCase()}</span>
                              </span>
                              <span className="w-5 h-5 shrink-0 flex items-center justify-center">
                                {w && <WarnBadge sev={w} size={16} />}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- The full confirmation page ----
function ConfirmationPage({
  onBack, onClose, onRun,
}: { onBack: () => void; onClose: () => void; onRun: () => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const cardEls = useRef<Map<string, HTMLElement>>(new Map());
  const subEls = useRef<Map<string, HTMLElement>>(new Map());
  const [pan, setPan] = useState({ x: 60, y: 60 });
  const [zoom, setZoom] = useState(0.8);
  const [edges, setEdges] = useState<{ d: string; warn?: Sev }[]>([]);
  const [sel, setSel] = useState<string>(CONF_SITES[0].key);
  const [openSite, setOpenSite] = useState<string | null>(CONF_SITES[0].key);
  const [actionId, setActionId] = useState<string | null>(null);
  const [focusing, setFocusing] = useState(false);
  const [res, setRes] = useState<Record<string, "skip" | "override">>({});
  const focusTimer = useRef<number | null>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const dragMoved = useRef(false);

  const roots = useMemo(() => buildRoots(), []);
  const register = (id: string, el: HTMLElement | null) => { if (el) cardEls.current.set(id, el); else cardEls.current.delete(id); };
  const regSub = (id: string, el: HTMLElement | null) => { if (el) subEls.current.set(id, el); else subEls.current.delete(id); };
  const offRect = (el: HTMLElement) => {
    const inner = innerRef.current; let x = 0, y = 0, n: HTMLElement | null = el;
    while (n && n !== inner) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  const recompute = () => {
    if (!innerRef.current) return;
    const list: { d: string; warn?: Sev }[] = [];
    const walk = (n: CNode) => {
      const pe = cardEls.current.get(n.id);
      (n.children ?? []).forEach(c => {
        const ce = cardEls.current.get(c.id);
        if (pe && ce) {
          const p = offRect(pe), q = offRect(ce);
          const sx = p.x + p.w / 2, sy = p.y + p.h, ex = q.x + q.w / 2, ey = q.y;
          const dy = Math.max(24, (ey - sy) * 0.5);
          // A resolved child (skip/override) no longer flags its incoming edge — mirrors ConfCard's own resolved state.
          const warn = res[c.id] ? undefined : c.warn;
          list.push({ d: `M ${sx} ${sy} C ${sx} ${sy + dy}, ${ex} ${ey - dy}, ${ex} ${ey}`, warn });
        }
        walk(c);
      });
    };
    roots.forEach(walk);
    setEdges(list);
  };
  const recomputeRef = useRef(recompute);
  recomputeRef.current = recompute;
  useLayoutEffect(() => { recompute(); const id = requestAnimationFrame(recompute); return () => cancelAnimationFrame(id); }, [res]);
  useEffect(() => { const on = () => recomputeRef.current(); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);

  // ---- Smooth zoom/pan, in the spirit of Figma/Framer/n8n's infinite canvases ----
  // Wheel/pinch events only ever set a *target* pose; a rAF loop eases the live
  // zoom/pan toward it each frame (critically-damped lerp), so a burst of wheel
  // ticks reads as one continuous glide instead of discrete steps. The zoom
  // factor itself is exponential in deltaY (`2^(-deltaY * k)`), the same curve
  // d3-zoom (open-source, MIT) uses for its wheel handler — it scales smoothly
  // with gesture speed instead of a fixed multiplier per tick.
  const ZOOM_MIN = 0.3, ZOOM_MAX = 1.8, ZOOM_EASE = 0.22;
  const anim = useRef({ z: zoom, p: pan, tz: zoom, tp: pan, raf: null as number | null });

  const tickZoomPan = () => {
    const a = anim.current;
    const dz = a.tz - a.z, dx = a.tp.x - a.p.x, dy = a.tp.y - a.p.y;
    if (Math.abs(dz) < 0.0006 && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
      a.z = a.tz; a.p = { ...a.tp }; a.raf = null;
      setZoom(a.z); setPan(a.p);
      return;
    }
    a.z += dz * ZOOM_EASE;
    a.p = { x: a.p.x + dx * ZOOM_EASE, y: a.p.y + dy * ZOOM_EASE };
    setZoom(a.z); setPan(a.p);
    a.raf = requestAnimationFrame(tickZoomPan);
  };
  const zoomPanTo = (tz: number, tp: { x: number; y: number }) => {
    const a = anim.current;
    a.tz = tz; a.tp = tp;
    if (a.raf == null) a.raf = requestAnimationFrame(tickZoomPan);
  };
  // Snap the animator to a pose instantly (used by focus(), which drives its own CSS transition).
  const snapZoomPanTo = (z: number, p: { x: number; y: number }) => {
    const a = anim.current;
    if (a.raf != null) { cancelAnimationFrame(a.raf); a.raf = null; }
    a.z = a.tz = z; a.p = a.tp = { ...p };
  };
  useEffect(() => () => { if (anim.current.raf != null) cancelAnimationFrame(anim.current.raf); }, []);

  const focus = (id: string) => {
    const target = subEls.current.get(id) ?? cardEls.current.get(id);
    const vp = viewportRef.current;
    if (!target || !vp || !innerRef.current) return;
    const r = offRect(target);
    const vw = vp.clientWidth, vh = vp.clientHeight;
    const nz = Math.max(0.4, Math.min(1.2, (vw - 140) / r.w, (vh - 140) / r.h));
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    const np = { x: vw / 2 - cx * nz, y: vh / 2 - cy * nz };
    setFocusing(true);
    snapZoomPanTo(nz, np);
    setZoom(nz);
    setPan(np);
    if (focusTimer.current) window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => setFocusing(false), 520);
  };
  useEffect(() => { const t = setTimeout(() => focus(CONF_SITES[0].key), 140); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const vp = viewportRef.current; if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = vp.getBoundingClientRect();
      const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
      // Trackpad pinch gestures arrive as wheel events with ctrlKey set — give them their own sensitivity.
      const k = e.ctrlKey ? 0.012 : 0.0022;
      const factor = Math.pow(2, -e.deltaY * k);
      setFocusing(false);
      const a = anim.current;
      const nz = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, a.tz * factor));
      const np = { x: cx - (cx - a.tp.x) * (nz / a.tz), y: cy - (cy - a.tp.y) * (nz / a.tz) };
      zoomPanTo(nz, np);
    };
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => vp.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setFocusing(false);
    snapZoomPanTo(anim.current.z, pan);
    dragMoved.current = false;
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    viewportRef.current?.classList.add("panning");
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved.current = true;
    const np = { x: drag.current.px + dx, y: drag.current.py + dy };
    snapZoomPanTo(anim.current.z, np);
    setPan(np);
  };
  const onPointerUp = () => { drag.current = null; viewportRef.current?.classList.remove("panning"); };

  // Toolbar +/- buttons zoom smoothly around the viewport's own center, same animator as the wheel.
  const zoomByButton = (factor: number) => {
    const vp = viewportRef.current; if (!vp) return;
    setFocusing(false);
    const a = anim.current;
    const cx = vp.clientWidth / 2, cy = vp.clientHeight / 2;
    const nz = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, a.tz * factor));
    const np = { x: cx - (cx - a.tp.x) * (nz / a.tz), y: cy - (cy - a.tp.y) * (nz / a.tz) };
    zoomPanTo(nz, np);
  };

  const pickSite = (k: string) => {
    const willOpen = openSite !== k;
    setSel(k); setOpenSite(willOpen ? k : null); setActionId(null);
    if (willOpen) focus(k);
  };
  const pickChild = (id: string, siteKey: string) => { setSel(id); setOpenSite(siteKey); setActionId(null); focus(id); };
  const pickCanvas = (id: string) => {
    if (dragMoved.current) return;
    setSel(id); setOpenSite(id.split(":")[0]);
    setActionId(prev => prev === id ? null : id);
  };
  const resolve = (id: string, action: "skip" | "override") => {
    setRes(r => ({ ...r, [id]: action }));
    toast(action === "skip" ? "Rule will be skipped on this site." : "Rule will override the existing one.");
  };
  const clearResolution = (id: string) => {
    setRes(r => { const next = { ...r }; delete next[id]; return next; });
  };

  const warnSites = CONF_SITES.filter(s => siteSeverity(s) !== "clean");

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col">
      <div className="flex items-center justify-between border-b px-6 py-3.5" style={{ borderColor: BORDER }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#374151]">
            <ArrowLeft size={15} /> Back
          </button>
          <div className="w-px h-5" style={{ background: BORDER }} />
          <div>
            <h2 className="text-[16px] font-semibold" style={{ color: TEXT }}>Confirm propagation</h2>
            <p className="text-[12px] text-[#6B7280]">Review everything that will be cloned to each destination site.</p>
          </div>
        </div>
        <X size={18} className="text-[#6B7280] cursor-pointer" onClick={onClose} />
      </div>

      {warnSites.length > 0 && (
        <div className="flex items-center gap-2 border-b px-6 py-2 bg-[#FFFBEB]" style={{ borderColor: BORDER }}>
          <AlertTriangle size={13} style={{ color: AMBER_TEXT }} />
          <span className="text-[12px]" style={{ color: AMBER_TEXT }}>
            {warnSites.length} site{warnSites.length === 1 ? "" : "s"} need attention — blinking nodes require review before running.
          </span>
        </div>
      )}

      <div className="flex-1 flex min-h-0">
        <AudienceRail activeId={sel} openSite={openSite} onPickSite={pickSite} onPickChild={pickChild} />
        <div className="flex-1 relative">
          <div ref={viewportRef} className="oj-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
            <div ref={innerRef} className="oj-inner"
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: focusing ? "transform .5s ease" : "none", ["--zoom" as never]: zoom }}>
              <svg className="oj-edges" width="8000" height="4000">
                {edges.map((e, i) => (
                  <path key={i} className={`oj-edge ${e.warn === "error" ? "is-error" : e.warn === "warning" ? "is-warning" : ""}`} d={e.d} />
                ))}
              </svg>
              <div style={{ display: "flex", flexDirection: "row", gap: 88, alignItems: "flex-start" }}>
                {roots.map(r => (
                  <CanvasNode key={r.id} node={r} selectedId={sel} actionId={actionId} res={res} register={register} regSub={regSub} onPick={pickCanvas} onResolve={resolve} onClear={clearResolution} />
                ))}
              </div>
            </div>

            {/* zoom controls */}
            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-md border bg-white px-1 py-1" style={{ borderColor: BORDER }}>
              <button className="p-1 rounded hover:bg-gray-100" onClick={() => zoomByButton(0.87)}><ZoomOut size={14} className="text-[#6B7280]" /></button>
              <span className="text-[11px] tabular-nums text-[#6B7280] w-9 text-center">{Math.round(zoom * 100)}%</span>
              <button className="p-1 rounded hover:bg-gray-100" onClick={() => zoomByButton(1.15)}><ZoomIn size={14} className="text-[#6B7280]" /></button>
              <div className="w-px h-4 bg-[#E5E7EB] mx-0.5" />
              <button className="p-1 rounded hover:bg-gray-100" onClick={() => focus(sel)}><Maximize2 size={13} className="text-[#6B7280]" /></button>
            </div>

            <div className="absolute top-3 left-3 text-[11px] text-[#9CA3AF] bg-white/80 rounded px-2 py-1">
              Drag to pan · scroll / pinch to zoom
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t px-6 py-3.5" style={{ borderColor: BORDER }}>
        <span className="text-[12px] text-[#6B7280]">
          {CONF_SITES.length} destination sites · {CONF_SITES.reduce((n, s) => n + confTotal(s), 0)} entities · Mode: Override
        </span>
        <div className="flex items-center gap-2">
          <button className="text-[13px] text-[#6B7280] px-3 py-2" onClick={onBack}>Cancel</button>
          <button className="rounded text-white text-[13px] font-semibold px-4 py-2 inline-flex items-center gap-1.5" style={{ background: BLUE }} onClick={onRun}>
            <Send size={13} /> Run propagation
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Root ----------

function Prototype() {
  return (
    <div className="min-h-screen" style={{ background: "#EEF2F6", fontFamily: "Inter, system-ui, sans-serif", color: TEXT, ['--blue' as never]: BLUE }}>
      <div className="p-6">
        <ScreenFrame><Screen1 /></ScreenFrame>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}


