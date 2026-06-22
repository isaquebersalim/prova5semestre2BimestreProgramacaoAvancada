const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { AppError } = require("../errors/AppError");

class UserRepository {
  constructor(filePath) {
    this.filePath = filePath;
    this.writeQueue = Promise.resolve();
  }

  async ensureStorage() {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });

    try {
      await fs.access(this.filePath);
    } catch {
      await fs.writeFile(this.filePath, "[]\n", "utf8");
    }
  }

  async readAll() {
    await this.ensureStorage();
    const content = await fs.readFile(this.filePath, "utf8");

    try {
      return JSON.parse(content);
    } catch {
      throw new AppError(
        "O arquivo de usuários está corrompido.",
        500,
        "INVALID_STORAGE",
      );
    }
  }

  async findAll() {
    return this.readAll();
  }

  async findById(id) {
    const users = await this.readAll();
    return users.find((user) => user.id === id) || null;
  }

  async findByEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await this.readAll();
    return (
      users.find((user) => user.email === normalizedEmail) || null
    );
  }

  async create({ name, email, passwordHash }) {
    const operation = this.writeQueue.then(async () => {
      const users = await this.readAll();

      if (users.some((user) => user.email === email)) {
        throw new AppError(
          "Já existe um usuário com este e-mail.",
          409,
          "EMAIL_ALREADY_EXISTS",
        );
      }

      const user = {
        id: randomUUID(),
        name,
        email,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      users.push(user);
      await fs.writeFile(
        this.filePath,
        `${JSON.stringify(users, null, 2)}\n`,
        "utf8",
      );

      return user;
    });

    this.writeQueue = operation.catch(() => undefined);
    return operation;
  }
}

module.exports = { UserRepository };
