import Redis from "ioredis";
import express from "express";

const app = express();
app.use(express.json());

const redis = new Redis("redis://localhost:6379");

app.post("/user/:id/json", async (req, res) => {
  await redis.set(`user:${req.params.id}`, JSON.stringify(req.body));
  res.json({
    success: true,
    message: "User saved as JSON",
    data: req.body,
  });
});

app.get("/user/:id/json", async (req, res) => {
  const rawData = await redis.get(`user:${req.params.id}`);
  res.json(JSON.parse(rawData));
});

app.post("/user/:id/hash", async (req, res) => {
  await redis.hset(`user:${req.params.id}`, req.body);
  res.json({
    success: true,
    message: "User saved as Hash",
    data: req.body,
  });
});
app.get("/user/:id/hash", async (req, res) => {
  const user = await redis.hgetall(`user:${req.params.id}`);
  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
