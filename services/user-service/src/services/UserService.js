const bcrypt = require("bcryptjs");
const { AppError } = require("../errors/AppError");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toPublicUser(user) {
  const { passwordHash, ...publicUser } = user;
  return publicUser;
}

class UserService {
  constructor(repository) {
    this.repository = repository;
  }

  async create(input = {}) {
    const name =
      typeof input.name === "string" ? input.name.trim() : "";
    const email =
      typeof input.email === "string"
        ? input.email.trim().toLowerCase()
        : "";
    const password =
      typeof input.password === "string" ? input.password : "";

    if (name.length < 2 || name.length > 100) {
      throw new AppError(
        "O nome deve conter entre 2 e 100 caracteres.",
        422,
        "INVALID_NAME",
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      throw new AppError(
        "Informe um e-mail válido.",
        422,
        "INVALID_EMAIL",
      );
    }

    if (password.length < 8 || password.length > 72) {
      throw new AppError(
        "A senha deve conter entre 8 e 72 caracteres.",
        422,
        "INVALID_PASSWORD",
      );
    }

    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw new AppError(
        "Já existe um usuário com este e-mail.",
        409,
        "EMAIL_ALREADY_EXISTS",
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await this.repository.create({
      name,
      email,
      passwordHash,
    });

    return toPublicUser(user);
  }

  async list() {
    const users = await this.repository.findAll();
    return users.map(toPublicUser);
  }

  async findById(id) {
    const user = await this.repository.findById(id);

    if (!user) {
      throw new AppError(
        "Usuário não encontrado.",
        404,
        "USER_NOT_FOUND",
      );
    }

    return toPublicUser(user);
  }

  async findCredentialsByEmail(email) {
    if (typeof email !== "string" || !EMAIL_PATTERN.test(email)) {
      throw new AppError(
        "Usuário não encontrado.",
        404,
        "USER_NOT_FOUND",
      );
    }

    const user = await this.repository.findByEmail(email);

    if (!user) {
      throw new AppError(
        "Usuário não encontrado.",
        404,
        "USER_NOT_FOUND",
      );
    }

    return user;
  }
}

module.exports = { UserService, toPublicUser };
