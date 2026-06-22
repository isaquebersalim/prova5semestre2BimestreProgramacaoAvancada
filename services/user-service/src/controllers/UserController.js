class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  create = async (req, res) => {
    const user = await this.userService.create(req.body);
    return res.status(201).json({ data: user });
  };

  list = async (req, res) => {
    const users = await this.userService.list();
    return res.json({
      data: users,
      meta: { total: users.length },
    });
  };

  findById = async (req, res) => {
    const user = await this.userService.findById(req.params.id);
    return res.json({ data: user });
  };

  findCredentialsByEmail = async (req, res) => {
    const user = await this.userService.findCredentialsByEmail(
      req.query.email,
    );

    return res.json({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
      },
    });
  };
}

module.exports = { UserController };

