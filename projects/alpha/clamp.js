function clamp(n, min, max) {
  if (!Number.isFinite(n) || !Number.isFinite(min) || !Number.isFinite(max)) {
    throw new TypeError("clamp arguments must be finite numbers");
  }
  if (min > max) {
    throw new RangeError("min must not be greater than max");
  }
  return Math.min(Math.max(n, min), max);
}
module.exports = { clamp };
