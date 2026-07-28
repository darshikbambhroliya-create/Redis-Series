import { Queue } from "bullmq";

const connection = {
  host: "localhost",
  port: 6379,
};

const EmailQueue = new Queue("emails", {
  connection,
});

export { EmailQueue, connection };
