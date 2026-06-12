import * as mundiales from "../../data/mundiales.js";

const notFound = (res, message) => res.status(404).json({ error: message });

export const getBySlug = (req, res) => {
  const mundial = mundiales.getBySlug(req.params.slug);

  if (!mundial) return notFound(res, "Mundial no encontrado");

  res.json(mundial);
};
