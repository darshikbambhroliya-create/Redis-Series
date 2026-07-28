import express from "express";
import { EmailQueue } from "./queue.js";

const app = express();

app.use(express.json());

app.post("/email", async (req, res) => {
  try {
    const job = await EmailQueue.add(
      "send-welcome-email",
      {
        to: req.body.to,
        from: req.body.from,
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 1000,
        },
      }
    );

    res.json({
      message: "Added Email",
      jobId: job.id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to add email job",
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running at port 3000");
});
