export type AidKind = "need" | "merit" | "free" | "program";

export type Route = {
  name: string;
  flag: string;
  note: string;
  region: RegionId;
  kind: AidKind;
};

export type RegionId = "usa" | "uki" | "can" | "eur" | "asia" | "anz" | "mea" | "glb";

export const REGIONS: { id: RegionId | "all"; label: string; code: string }[] = [
  { id: "all", label: "All regions", code: "ALL" },
  { id: "usa", label: "USA", code: "USA" },
  { id: "uki", label: "UK & Ireland", code: "UKI" },
  { id: "can", label: "Canada", code: "CAN" },
  { id: "eur", label: "Europe", code: "EUR" },
  { id: "asia", label: "Asia", code: "ASA" },
  { id: "anz", label: "Australia & NZ", code: "ANZ" },
  { id: "mea", label: "MEA & LatAm", code: "MEA" },
  { id: "glb", label: "Global programs", code: "GLB" },
];

export const KINDS: { id: AidKind | "all"; label: string }[] = [
  { id: "all", label: "All aid" },
  { id: "need", label: "Need-based" },
  { id: "merit", label: "Merit" },
  { id: "free", label: "Tuition-free" },
  { id: "program", label: "Scholarship program" },
];

export const KIND_LABEL: Record<AidKind, string> = {
  need: "NEED",
  merit: "MERIT",
  free: "TUITION-FREE",
  program: "PROGRAM",
};

export const ROUTES: Route[] = [
  // USA
  { name: "NYU", flag: "🇺🇸", note: "AnBryce — full tuition", region: "usa", kind: "need" },
  { name: "Harvard", flag: "🇺🇸", note: "Free if family income < $85k", region: "usa", kind: "need" },
  { name: "Yale", flag: "🇺🇸", note: "100% need met, no loans", region: "usa", kind: "need" },
  { name: "Princeton", flag: "🇺🇸", note: "Full ride < $100k income", region: "usa", kind: "need" },
  { name: "Stanford", flag: "🇺🇸", note: "Knight-Hennessy + need-based", region: "usa", kind: "need" },
  { name: "MIT", flag: "🇺🇸", note: "Free if income < $100k", region: "usa", kind: "need" },
  { name: "Columbia", flag: "🇺🇸", note: "100% demonstrated need", region: "usa", kind: "need" },
  { name: "UPenn", flag: "🇺🇸", note: "Grant-only aid, no loans", region: "usa", kind: "need" },
  { name: "Dartmouth", flag: "🇺🇸", note: "Free if income < $125k", region: "usa", kind: "need" },
  { name: "Brown", flag: "🇺🇸", note: "100% need met", region: "usa", kind: "need" },
  { name: "Cornell", flag: "🇺🇸", note: "Strong need-based aid", region: "usa", kind: "need" },
  { name: "Duke", flag: "🇺🇸", note: "Karsh Intl — full ride", region: "usa", kind: "need" },
  { name: "Vanderbilt", flag: "🇺🇸", note: "Cornelius Vanderbilt Scholarship", region: "usa", kind: "merit" },
  { name: "WashU", flag: "🇺🇸", note: "Danforth Scholars — full ride", region: "usa", kind: "merit" },
  { name: "Notre Dame", flag: "🇺🇸", note: "100% need met", region: "usa", kind: "need" },
  { name: "USC", flag: "🇺🇸", note: "Trustee & Mork — full ride", region: "usa", kind: "merit" },
  { name: "Emory", flag: "🇺🇸", note: "Emory Scholars Program", region: "usa", kind: "merit" },
  { name: "Rice", flag: "🇺🇸", note: "Free tuition < $140k income", region: "usa", kind: "need" },
  { name: "Caltech", flag: "🇺🇸", note: "Free tuition < $100k", region: "usa", kind: "need" },
  { name: "Johns Hopkins", flag: "🇺🇸", note: "100% need, no loans", region: "usa", kind: "need" },
  { name: "Northwestern", flag: "🇺🇸", note: "100% need met, no loans", region: "usa", kind: "need" },
  { name: "U Chicago", flag: "🇺🇸", note: "Odyssey — free tuition", region: "usa", kind: "need" },
  { name: "Amherst", flag: "🇺🇸", note: "Need-blind, full ride", region: "usa", kind: "need" },
  { name: "Williams", flag: "🇺🇸", note: "All-grant, no loans", region: "usa", kind: "need" },
  { name: "Pomona", flag: "🇺🇸", note: "100% need, no loans", region: "usa", kind: "need" },
  { name: "Davis UWC", flag: "🇺🇸", note: "Full ride · 90+ colleges", region: "usa", kind: "program" },

  // UK & Ireland
  { name: "Oxford", flag: "🇬🇧", note: "Reach Oxford · Crankstart", region: "uki", kind: "need" },
  { name: "Cambridge", flag: "🇬🇧", note: "Gates Cambridge — full ride", region: "uki", kind: "program" },
  { name: "LSE", flag: "🇬🇧", note: "Undergrad Support Scheme", region: "uki", kind: "need" },
  { name: "Imperial", flag: "🇬🇧", note: "President's Scholarship", region: "uki", kind: "merit" },
  { name: "UCL", flag: "🇬🇧", note: "Global Undergrad Scholarships", region: "uki", kind: "merit" },
  { name: "Edinburgh", flag: "🇬🇧", note: "Edinburgh Global awards", region: "uki", kind: "merit" },
  { name: "St Andrews", flag: "🇬🇧", note: "Global Excellence awards", region: "uki", kind: "merit" },
  { name: "Trinity Dublin", flag: "🇮🇪", note: "Global Excellence awards", region: "uki", kind: "merit" },

  // Canada
  { name: "U Toronto", flag: "🇨🇦", note: "Lester B. Pearson — full ride", region: "can", kind: "merit" },
  { name: "UBC", flag: "🇨🇦", note: "Intl Major Entrance Schol.", region: "can", kind: "merit" },
  { name: "McGill", flag: "🇨🇦", note: "Major Entrance Scholarships", region: "can", kind: "merit" },
  { name: "Waterloo", flag: "🇨🇦", note: "President's Intl Scholarship", region: "can", kind: "merit" },

  // Europe
  { name: "Sciences Po", flag: "🇫🇷", note: "Émile Boutmy — full tuition", region: "eur", kind: "need" },
  { name: "École Polytechnique", flag: "🇫🇷", note: "Bachelor scholarships", region: "eur", kind: "merit" },
  { name: "TU Munich", flag: "🇩🇪", note: "Tuition-free + DAAD", region: "eur", kind: "free" },
  { name: "Heidelberg", flag: "🇩🇪", note: "Tuition-free + DAAD", region: "eur", kind: "free" },
  { name: "ETH Zürich", flag: "🇨🇭", note: "ETH Excellence Scholarship", region: "eur", kind: "merit" },
  { name: "EPFL", flag: "🇨🇭", note: "Excellence Fellowships", region: "eur", kind: "merit" },
  { name: "Bocconi", flag: "🇮🇹", note: "Full tuition merit awards", region: "eur", kind: "merit" },
  { name: "IE University", flag: "🇪🇸", note: "IE Foundation scholarships", region: "eur", kind: "merit" },
  { name: "KU Leuven", flag: "🇧🇪", note: "Science@Leuven scholarships", region: "eur", kind: "merit" },
  { name: "Karolinska", flag: "🇸🇪", note: "Global Master's scholarships", region: "eur", kind: "merit" },
  { name: "Lund", flag: "🇸🇪", note: "Global Scholarship", region: "eur", kind: "merit" },

  // Asia
  { name: "NUS", flag: "🇸🇬", note: "Science & Tech Undergrad Schol.", region: "asia", kind: "merit" },
  { name: "NTU Singapore", flag: "🇸🇬", note: "Nanyang Scholarship — full ride", region: "asia", kind: "merit" },
  { name: "HKU", flag: "🇭🇰", note: "HKU Foundation Entrance Schol.", region: "asia", kind: "merit" },
  { name: "HKUST", flag: "🇭🇰", note: "Full tuition merit scholarships", region: "asia", kind: "merit" },
  { name: "U Tokyo", flag: "🇯🇵", note: "MEXT — full ride + stipend", region: "asia", kind: "program" },
  { name: "Waseda", flag: "🇯🇵", note: "Intl Student Scholarship", region: "asia", kind: "merit" },
  { name: "KAIST", flag: "🇰🇷", note: "Intl Student Scholarship", region: "asia", kind: "merit" },
  { name: "Seoul Nat'l", flag: "🇰🇷", note: "SNU Global Scholarship", region: "asia", kind: "merit" },
  { name: "Tsinghua", flag: "🇨🇳", note: "Schwarzman + CSC — full ride", region: "asia", kind: "program" },
  { name: "Peking", flag: "🇨🇳", note: "Yenching + CSC scholarships", region: "asia", kind: "program" },

  // Australia & NZ
  { name: "U Melbourne", flag: "🇦🇺", note: "Intl Undergrad Scholarship", region: "anz", kind: "merit" },
  { name: "ANU", flag: "🇦🇺", note: "Chancellor's Intl Scholarship", region: "anz", kind: "merit" },
  { name: "U Sydney", flag: "🇦🇺", note: "Sydney Scholars Awards", region: "anz", kind: "merit" },
  { name: "U Auckland", flag: "🇳🇿", note: "Intl Excellence Scholarship", region: "anz", kind: "merit" },

  // MEA & LatAm
  { name: "NYU Abu Dhabi", flag: "🇦🇪", note: "Need-blind · full rides common", region: "mea", kind: "need" },
  { name: "KAUST", flag: "🇸🇦", note: "Full ride + stipend", region: "mea", kind: "free" },
  { name: "Ashesi", flag: "🇬🇭", note: "MasterCard Foundation Scholars", region: "mea", kind: "program" },
  { name: "AIMS", flag: "🇿🇦", note: "Full ride STEM master's", region: "mea", kind: "free" },
  { name: "Tec de Monterrey", flag: "🇲🇽", note: "Líderes del Mañana — full ride", region: "mea", kind: "merit" },

  // Cross-border programs
  { name: "Schwarzman Scholars", flag: "🌍", note: "Full ride · master's @ Tsinghua", region: "glb", kind: "program" },
  { name: "Rhodes Scholarship", flag: "🌍", note: "Full ride · Oxford", region: "glb", kind: "program" },
  { name: "Chevening", flag: "🌍", note: "UK gov · full master's funding", region: "glb", kind: "program" },
  { name: "Fulbright", flag: "🌍", note: "Full ride to study in the US", region: "glb", kind: "program" },
  { name: "Erasmus Mundus", flag: "🌍", note: "Joint EU master's · full ride", region: "glb", kind: "program" },
  { name: "DAAD", flag: "🌍", note: "Germany · full funding + stipend", region: "glb", kind: "program" },
  { name: "MEXT", flag: "🌍", note: "Japan gov · full ride + stipend", region: "glb", kind: "program" },
  { name: "MasterCard Foundation", flag: "🌍", note: "Full ride · 30+ partner unis", region: "glb", kind: "program" },
];
