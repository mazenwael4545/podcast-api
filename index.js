import express from "express";
import dotenv from "dotenv";
import admin from "firebase-admin";

dotenv.config();

const app = express();
const port = process.env.PORT;
const serviceAccount = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/episodes', async (req, res) => {
  try {
    const snapshot = await db.collection("episodes").get();
    const users = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch episodes' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});