const { Perfil } = require("../models");

// GET all tasks
exports.getAll = async (req, res) => {
  const perfis = await Perfil.findAll();
  res.json(perfis);
};
