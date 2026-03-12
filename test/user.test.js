const request = require("supertest");
const express = require("express");

const app = express();

app.get("/api/users", (req, res) => {
  res.json({ message: "Users route working" });
});

describe("User API Integration Test", () => {

  it("GET /api/users should return success message", (done) => {
    request(app)
      .get("/api/users")
      .expect(200)
      .end((err, res) => {
        if (err) return done(err);

        if (res.body.message === "Users route working") {
          done();
        } else {
          done(new Error("Wrong response"));
        }
      });
  });

});