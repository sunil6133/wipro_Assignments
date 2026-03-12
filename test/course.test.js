const chai = require("chai");
const expect = chai.expect;

describe("Course API Unit Test", () => {

  it("should check course name", () => {
    const course = { name: "NodeJS", duration: "3 months" };

    expect(course).to.have.property("name");
    expect(course.name).to.equal("NodeJS");
  });

  it("should check course duration", () => {
    const course = { name: "Python", duration: "2 months" };

    expect(course.duration).to.equal("2 months");
  });

});