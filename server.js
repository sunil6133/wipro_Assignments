const express = require("express");

const app = express();

app.use(express.json());

/* Sample courses data */
let courses = [
  { id: 1, name: "JavaScript", duration: "3 months" },
  { id: 2, name: "Python", duration: "2 months" }
];

/* GET all courses */
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

/* POST new course */
app.post("/api/courses", (req, res) => {
  const { name, duration } = req.body;

  if (!name || !duration) {
    return res.status(400).json({ error: "Course name and duration required" });
  }

  const newCourse = {
    id: courses.length + 1,
    name,
    duration
  };

  courses.push(newCourse);
  res.json(newCourse);
});

/* PUT update course */
app.put("/api/courses/:id", (req, res) => {
  const course = courses.find(c => c.id == req.params.id);

  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  course.name = req.body.name || course.name;
  course.duration = req.body.duration || course.duration;

  res.json(course);
});

/* DELETE course */
app.delete("/api/courses/:id", (req, res) => {
  const index = courses.findIndex(c => c.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Course not found" });
  }

  courses.splice(index, 1);

  res.json({ message: "Course deleted successfully" });
});

/* Users API for integration testing */
app.get("/api/users", (req, res) => {
  res.json({ message: "Users route working" });
});

/* Status route for deployment check */
app.get("/status", (req, res) => {
  res.send("App is live");
});

/* Use environment PORT for deployment */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});