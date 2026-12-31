// Records shown in searchable directories

export interface TalentProfile {
  id: string;
  name: string;
  role: string;
  category: string;
  skills: string[];
  location: string;
  years: number;
  level: string;
  rate: string;
  availability: string;
  engagement: string;
  bio: string;
}

export interface Internship {
  id: string;
  category: string;
  title: string;
  organisation: string;
  duration: string;
  fee: string;
  tags: string[];
  description: string;
  eligibility: string;
}

// What a directory block on a page shows
export type DirectorySource = "talent" | "topTalent" | "internships";

export interface DirectorySelect {
  // Record field the select filters on
  key: string;
  options: { value: string; label: string }[];
}

export interface DirectorySpec {
  source: DirectorySource;
  search: string;
  selects: DirectorySelect[];
  // Record field the pills filter on
  pillKey: string;
  pills: string[];
  // Label after the result count, e.g. "professionals"
  count: string;
  empty: string;
}

// A record flattened for the generic filter UI
export interface DirectoryItem {
  id: string;
  // Fields the select filters and pills match against
  fields: Record<string, string>;
  // All text the search box looks through
  haystack: string;
  kind: "talent" | "internship";
  talent?: TalentProfile;
  internship?: Internship;
}
