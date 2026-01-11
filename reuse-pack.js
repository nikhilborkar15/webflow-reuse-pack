/* reuse-pack.js */

// Auth
function validateEmail(email) {
  const e = String(email || "").trim();
  if (!e) return "Email is required";
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(e)) return "Invalid email format";
  return null;
}
function validatePassword(pw) {
  const p = String(pw || "");
  if (!p) return "Password is required";
  if (p.length < 8) return "Password must be at least 8 characters";
  return null;
}

// Profile
function validateProfile(input) {
  const errors = [];
  const name = String(input?.name || "").trim();
  const age = Number(input?.age);
  const gender = String(input?.gender || "").toLowerCase();
  const location = String(input?.location || "").trim();

  if (!name) errors.push("Name is required");
  if (!Number.isFinite(age) || age < 18 || age > 80) errors.push("Age must be between 18 and 80");
  if (!["male", "female", "other"].includes(gender)) errors.push("Invalid gender");
  if (!location) errors.push("Location is required");
  return errors;
}
function validatePreferences(pref) {
  const errors = [];
  const min = Number(pref?.ageMin);
  const max = Number(pref?.ageMax);
  if (!Number.isFinite(min) || min < 18) errors.push("Preferred min age must be >= 18");
  if (!Number.isFinite(max) || max > 80) errors.push("Preferred max age must be <= 80");
  if (Number.isFinite(min) && Number.isFinite(max) && min > max) errors.push("Min age cannot be greater than max age");
  return errors;
}

// Normalizers
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function normalizeProfile(p) {
  const name = String(p?.name || "").trim();
  const location = String(p?.location || "").trim();
  const age = clamp(Number(p?.age || 0), 18, 80);
  const gender = String(p?.gender || "other").toLowerCase();
  return { ...p, name, location, age, gender };
}
function normalizePreferences(pref) {
  let ageMin = clamp(Number(pref?.ageMin || 18), 18, 80);
  let ageMax = clamp(Number(pref?.ageMax || 30), 18, 80);
  if (ageMin > ageMax) [ageMin, ageMax] = [ageMax, ageMin];
  const location = String(pref?.location || "").trim();
  return { ...pref, ageMin, ageMax, location };
}

// Expose
window.ReusePack = {
  validateEmail,
  validatePassword,
  validateProfile,
  validatePreferences,
  normalizeProfile,
  normalizePreferences,
  clamp
};
