function validateTaskName(name) {
  if (typeof name !== "string") {
    return false;
  }
  if (name.length > 60) {
    return false;
  }
  return name.trim() !== "";
}

module.exports = validateTaskName;
