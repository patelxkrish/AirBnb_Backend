// Escapes characters with special meaning in regular expressions so user
// input can be safely interpolated into a Mongo $regex query.
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = escapeRegex;
