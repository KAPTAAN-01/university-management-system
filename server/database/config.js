const mongoose = require("mongoose");

const DB = process.env.DATABASE_CONNECTION_STRING;

if (!DB) {
    console.log("DATABASE_CONNECTION_STRING is not set, skipping database connection.");
} else {
    mongoose.connect(DB).then(() => {
        console.log("Database connected!");
    }).catch((error) => {
        console.error("Failed to connect database.", error);
    });
}
