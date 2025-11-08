const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const app = express();
app.use(cors());
app.use(express.json());

// Load service account from base64 string
if (!process.env.SERVICE_ACCOUNT_JSON_BASE64) {
  console.error("ERROR: SERVICE_ACCOUNT_JSON_BASE64 environment variable is missing.");
  process.exit(1);
}
const serviceAccountJson = JSON.parse(
  Buffer.from(process.env.SERVICE_ACCOUNT_JSON_BASE64, "base64").toString("utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccountJson)
});

const db = admin.firestore();
const COLLECTION = "domainClassifications";

// Helper to check cache expiry (1 day TTL)
function isExpired(data) {
  const ONE_DAY = 86400 * 1000;
  if (!data.updatedAt) return true;
  const last = data.updatedAt.toDate();
  return (Date.now() - last.getTime()) > ONE_DAY;
}

// Simple example classifier — Replace with your AI later
async function classifyDomain(domain) {
  return {
    classification: "unknown",
    model: "default"
  };
}

app.post("/classify", async (req, res) => {
  try {
    const { domain } = req.body;
    if (!domain) return res.status(400).json({ error: "domain is required" });

    const docRef = db.collection(COLLECTION).doc(domain);
    const docSnap = await docRef.get();

    if (docSnap.exists && !isExpired(docSnap.data())) {
      return res.json({ source: "cache", data: docSnap.data() });
    }

    const classification = await classifyDomain(domain);

    const data = {
      domain,
      classification: classification.classification,
      model: classification.model,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    await docRef.set(data, { merge: true });

    res.json({ source: "model", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "internal error" });
  }
});

const PORT = process.env.PORT || 3000;  
app.listen(PORT, () => console.log("Backend running on port " + PORT));
