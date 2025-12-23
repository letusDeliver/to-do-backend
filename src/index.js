console.log("This is a backend application for to do");

import { connectDb } from "./db/db-connect.js";
import dotenv from "dotenv";
import { app } from "./app.js";

dotenv.config({ path: "./.env" });

connectDb()
  .then(() => {
    app.on("error", (error) => {
      console.log(error);
      process.exit(1);
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running at port ${process.env.PORT || 8000}`);
    });
  })
  .catch((error) => {
    console.log("Mongodb connectivity failed !!", error);
  });
