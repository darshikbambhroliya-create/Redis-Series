import Redis from "ioredis";

const subscriber = new Redis("redis://localhost:6379");

subscriber.subscribe("notification", (error) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("subscribe successfully!");
});

subscriber.on("message", (channel, message) => {
  console.log("Recieved in", channel, ":", JSON.parse(message));
});
