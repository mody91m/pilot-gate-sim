function slugify(s) {
  if (typeof s !== "string") {
    throw new TypeError("slugify argument must be a string");
  }
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
module.exports = { slugify };
