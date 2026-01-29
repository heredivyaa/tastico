import axios from "axios";

const RAZORPAY_BASE_URL = "https://api.razorpay.com/v1";

const authHeader = {
  Authorization:
    "Basic " +
    Buffer.from(
      `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
    ).toString("base64"),
  "Content-Type": "application/json",
};

/* =====================================
   STEP 1: CREATE CONTACT
===================================== */
async function createContact(name: string, upiId: string) {
  const res = await axios.post(
    `${RAZORPAY_BASE_URL}/contacts`,
    {
      name,
      type: "vendor",
      reference_id: `CONTACT_${Date.now()}`,
      notes: {
        upiId,
      },
    },
    { headers: authHeader }
  );

  return res.data.id; // contact_id
}

/* =====================================
   STEP 2: CREATE FUND ACCOUNT (UPI)
===================================== */
async function createFundAccount(contactId: string, upiId: string) {
  const res = await axios.post(
    `${RAZORPAY_BASE_URL}/fund_accounts`,
    {
      contact_id: contactId,
      account_type: "vpa",
      vpa: {
        address: upiId,
      },
    },
    { headers: authHeader }
  );

  return res.data.id; // fund_account_id
}

/* =====================================
   STEP 3: CREATE PAYOUT
===================================== */
export async function createPartnerPayout(
  partnerName: string,
  partnerUpiId: string,
  amount: number, // rupees
  currency = "INR",
  notes: Record<string, any> = {}
) {
  try {
    // 1️⃣ Contact
    const contactId = await createContact(partnerName, partnerUpiId);

    // 2️⃣ Fund Account
    const fundAccountId = await createFundAccount(contactId, partnerUpiId);

    // 3️⃣ Payout
    const payoutRes = await axios.post(
      `${RAZORPAY_BASE_URL}/payouts`,
      {
        account_number: process.env.RAZORPAYX_ACCOUNT_NUMBER,
        fund_account_id: fundAccountId,
        amount: amount * 100, // paise
        currency,
        mode: "UPI",
        purpose: "payout",
        queue_if_low_balance: true,
        reference_id: `PAYOUT_${Date.now()}`,
        narration: "Partner booking payout",
        notes,
      },
      { headers: authHeader }
    );

    return {
      success: true,
      payoutId: payoutRes.data.id,
      status: payoutRes.data.status,
      raw: payoutRes.data,
    
    };
  } catch (error: any) {
    console.error(
      "Error in Payout Razorpay helper:",
      error?.response?.data || error
    );

    return {
      success: false,
      message:
        error?.response?.data?.error?.description ||
        "Razorpay payout failed",
      raw: error?.response?.data,
    };
  }
}
