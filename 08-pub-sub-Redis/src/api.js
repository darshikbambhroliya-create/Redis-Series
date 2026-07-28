import express from "express";
import Redis from "ioredis";

const publisher = new Redis("redis://localhost:6379");

const app = express();

app.use(express.json());

app.post("/notification", async (req, res) => {
  const payload = {
    title: req.body.title,
    createdAt: new Date().toISOString(),
  };
  const recievers = await publisher.publish(
    "notification",
    JSON.stringify(payload)
  );
  res.json({
    message: "Notification send",
  });
});

app.listen(3000, () => {
  console.log("express is running");
});
