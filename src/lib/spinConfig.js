// Saare rules yahan hain. Team ke confirm karne par sirf ye file badalni hai.
export const TIER_A = [0.3, 0.4, 0.5]; // 30% users
export const TIER_B = [0.6, 1.0, 1.2]; // 20% users
export const SHARE_A = 0.3;
export const SHARE_B = 0.2; // baaki 50% = Better Luck Next Time
export const COOLDOWN_MS = 24 * 60 * 60 * 1000;

// Wheel ke 12 hisse: % aur BLNT ek ke baad ek (null = BLNT)
export const SEGMENTS = [0.3, null, 0.6, null, 0.4, null, 1.0, null, 0.5, null, 1.2, null];
