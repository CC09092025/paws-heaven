// helpers.js: small helpers for the volunteer report
function formatName(name) {
  const words = name.trim().toLowerCase().split(" ");
  const fixed = [];
  for (const word of words) {
    fixed.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return fixed.join(" ");
}

module.exports = formatName;
