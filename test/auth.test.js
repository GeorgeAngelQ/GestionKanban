require('dotenv').config();
const chai = require("chai");
const { expect } = chai;
const request = require("supertest");
const createApp = require("../src/app");
const container = require("../src/infrastructure/config/DependencyContainer");
const { User } = require("../src/domain/entities/User"); 

let app;
let server;

const testUser = {
  name: "Test User",
  email: "user@test.com",
  password: "Newpassword123*"
};

before(async () => {
  await container.init();
  app = createApp(container.controllers, container.middlewares);
  server = app.listen(0);

  await User.destroy({ where: { email: testUser.email } });
});

after(async () => {
  server.close();
  await container.close();
});

describe("Authentication Endpoints", () => {
  describe("POST /api/users/register", () => {
    it("should register a new user successfully", async () => {
      const res = await request(app)
        .post("/api/users/register")
        .send(testUser);

      expect(res.status).to.equal(201);
      expect(res.body.data).to.have.property("id");
    });

    it("should fail registration with existing email", async () => {
      const res = await request(app)
        .post("/api/users/register")
        .send(testUser);

      expect(res.status).to.equal(409);
      expect(res.body).to.have.property("error");
    });
  });

  describe("POST /api/users/login", () => {
    it("should login successfully with valid credentials", async () => {
      const res = await request(app)
        .post("/api/users/login")
        .send({ email: testUser.email, password: testUser.password });

      expect(res.status).to.equal(200);
      expect(res.body.data).to.have.property("token");
    });

    it("should fail login with invalid credentials", async () => {
      const res = await request(app)
        .post("/api/users/login")
        .send({ email: testUser.email, password: "wrongpassword" });

      expect(res.status).to.equal(401);
      expect(res.body).to.have.property("error");
    });
  });
});
