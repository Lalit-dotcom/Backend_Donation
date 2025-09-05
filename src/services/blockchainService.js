const crypto = require("crypto");

function generateTransactionHash(donationId, userId) {
  return "0x" + crypto.createHash("sha256")
    .update(donationId + "_" + userId + "_" + Date.now())
    .digest("hex");
}

module.exports = { generateTransactionHash };
