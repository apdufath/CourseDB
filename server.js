const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/CourseDB";

app.use(express.json());

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 0,
    },
    instructor: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model("Course", courseSchema);

app.post(["/courses", "/api/courses"], async (request, response, next) => {
  try {
    const course = await Course.create(request.body);
    response.status(201).json(course);
  } catch (error) {
    next(error);
  }
});

app.get(["/courses", "/api/courses"], async (_request, response, next) => {
  try {
    const courses = await Course.find();
    response.json(courses);
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ message: "Malformed JSON" });
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return response.status(400).json({
      message: "Invalid course data",
      errors: Object.values(error.errors).map((item) => item.message),
    });
  }

  console.error(error);
  response.status(500).json({ message: "Internal server error" });
});

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
}

start();