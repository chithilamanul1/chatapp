// Stealth Authorization Constants

export const ADMIN_ID_1 = process.env.NEXT_PUBLIC_ADMIN_ID_1 || "your-uuid-1"; // You
export const ADMIN_ID_2 = process.env.NEXT_PUBLIC_ADMIN_ID_2 || "her-uuid-2";  // Her

// Secret Sequences
export const SECRET_CODE_1 = "1212+01"; // Logic for Admin 1
export const SECRET_CODE_2 = "2011+2011"; // Logic for Admin 2

// Supabase Credentials (using the ones provided)
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://aujfrpismvfgqyvxlwyq.supabase.co";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_JOK9CS2IJcN2U8wBPPbE4Q_SuXY5pXo";

export const IS_AUTHORIZED = (userId: string) => {
  return userId === ADMIN_ID_1 || userId === ADMIN_ID_2;
};
