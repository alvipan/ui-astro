// src/index.ts
export * from "./components";

export type AlignMode = "auto" | "ltr" | "rtl";
export type TextSegment = { index: number; text: string };
export type TranslationsByLang = Record<string, TextSegment[]>;
export type EntryType = "syair" | "paragraf" | "quran" | "hadits";

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  active?: boolean;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export interface TabItem {
  id: string;
  label: string;
  badge?: string;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface PageNavLink {
  label: string;
  href: string;
  description?: string;
}

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface TimelineItem {
  title: string;
  time?: string;
  description?: string;
  status?: "done" | "current" | "pending" | "danger";
  badge?: string;
}

export interface TocItem {
  id: string;
  text: string;
  depth?: 2 | 3;
}

export interface ChartDatum {
  label: string;
  value: number;
  color?: string;
}
