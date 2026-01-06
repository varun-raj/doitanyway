export type IntervalType = 'daily' | 'weekly' | 'monthly' | 'bimonthly' | 'quarterly' | 'yearly' | 'custom';
export type FontFamily = 'font-hand' | 'font-indie' | 'font-dancing' | 'font-patrick' | 'font-sans' | 'font-serif';
export type PaperSize = 'A4' | 'Letter' | 'Legal' | 'A3';

export interface TextStyle {
  fontSize: string;
  color: string;
  fontFamily: FontFamily;
}

export interface Habit {
  id: string;
  name: string;
  interval: IntervalType;
  customCount?: number;
  color: string;
}

export interface AppState {
  username: string;
  habits: Habit[];
  captionStyle: TextStyle;
  headingStyle: TextStyle;
  paperSize: PaperSize;
}

export const PAPER_DIMENSIONS: Record<PaperSize, { width: string; height: string; label: string }> = {
  'A4': { width: '210mm', height: '297mm', label: 'A4 (210mm x 297mm)' },
  'Letter': { width: '215.9mm', height: '279.4mm', label: 'Letter (8.5" x 11")' },
  'Legal': { width: '215.9mm', height: '355.6mm', label: 'Legal (8.5" x 14")' },
  'A3': { width: '297mm', height: '420mm', label: 'A3 (297mm x 420mm)' },
};

export const INTERVAL_OPTIONS: { value: IntervalType; label: string; defaultCount: number }[] = [
  { value: 'daily', label: 'Daily (365)', defaultCount: 365 },
  { value: 'weekly', label: 'Weekly (52)', defaultCount: 52 },
  { value: 'monthly', label: 'Monthly (12)', defaultCount: 12 },
  { value: 'bimonthly', label: 'Bi-Monthly (6)', defaultCount: 6 },
  { value: 'quarterly', label: 'Quarterly (4)', defaultCount: 4 },
  { value: 'yearly', label: 'Yearly (1)', defaultCount: 1 },
  { value: 'custom', label: 'Custom Number', defaultCount: 100 },
];