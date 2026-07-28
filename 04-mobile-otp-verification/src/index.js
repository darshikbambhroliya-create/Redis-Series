import Redis from "ioredis";
import express, { json } from "express";

const redis = new Redis("redis://localhost:6379");

const app = express();
app.use(express.json());

function otpKey(phone) {
  return `otp:${phone}`;
}
app.get("/", async (req, res) => {
  res.json({
    message: "server is running",
  });
});

app.post("/otp", async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.set(otpKey(phone), otp, "EX", 180);
  console.log("/Otp", otpKey(phone));
  res.json({
    message: "OTP Sent",
    phone: phone,
    otp: otp,
  });
});

app.post("/otp/verify", async (req, res) => {
  const { phone, otp } = req.body;

  const savedOtp = await redis.get(otpKey(phone));

  console.log("/otp/verify");

  if (!savedOtp) {
    return res.status(400).json({
      message: "OTP has expired",
    });
  }

  if (otp !== savedOtp) {
    return res.status(400).json({
      message: "Invalid OTP",
    });
  }

  await redis.del(otpKey(phone));

  return res.json({
    message: "OTP verified successfully",
  });
});

app.get("/otp/:phone/ttl", async (req, res) => {
  const ttl = await redis.ttl(otpKey(req.params.phone));

  res.json({ ttl });
});

app.listen(3000, () => {
  console.log(`http://localhost:3000`);
});
