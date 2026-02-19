const connectDB = require("./src/config/db");

(async function() {
   await connectDB();
   const app = require("./src/app");
})()
