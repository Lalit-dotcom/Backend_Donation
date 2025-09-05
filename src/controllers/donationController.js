const { supabase } = require("../config/supabaseClient");
const { generateTransactionHash } = require("../services/blockchainService");

const createDonation = async (req, res) => {
  try {
    const { user_id, amount, currency, payment_method, purpose } = req.body;

    // Step 1: Insert donation into DB (status = Pending)
    const { data, error } = await supabase
      .from("donations")
      .insert([{ user_id, amount, currency, payment_method, purpose, status: "Pending" }])
      .select()
      .single();

    if (error) throw error;

    // Step 2: Generate blockchain transaction hash
    const txHash = generateTransactionHash(data.donation_id, user_id);

    // Step 3: Update donation with hash and mark Success
    await supabase
      .from("donations")
      .update({ transaction_hash: txHash, status: "Success" })
      .eq("donation_id", data.donation_id);

    res.status(201).json({ success: true, donation: { ...data, transaction_hash: txHash, status: "Success" } });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { createDonation };
