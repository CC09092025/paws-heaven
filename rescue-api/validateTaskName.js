// validateTaskName.js
function validateTaskName(name) {
  if (typeof name !== "string") {
    return false;
  }
  return name.trim() !== "";
}

module.exports = validateTaskName;
