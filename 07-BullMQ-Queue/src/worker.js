import { Worker } from "bullmq";
import { ConnectionQueue } from "./queue.js";

const worker = new Worker(
  "emails",
  async (job) => {
    console.log(`Processing email job... ID: ${job.id}, Name: ${job.name}`);

    // Simulate sending email
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log(`Email sent! ID: ${job.id}, Data:`, job.data);
  },
  {
    ConnectionQueue,
  }
);
worker.on("completed", (job) => {
  console.log(`✅ Job completed: ${job.name} (${job.id})`);
});

worker.on("failed", (job, err) => {
  console.log(`❌ Job failed: ${job?.name} (${job?.id})`);
  console.error(err);
});
