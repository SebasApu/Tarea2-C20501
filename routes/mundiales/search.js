import * as mundiales from "../../data/mundiales.js";
import schema from "./search.schema.js";

const DEFAULT_ERROR = "Búsqueda inválida";

export const search = (req, res) => {
  const parsed = schema.safeParse(req.params);

  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? DEFAULT_ERROR;
    return res.status(400).json({ error });
  }

  const query = parsed.data.text;
  const resultados = mundiales.search(query);
  res.json(resultados);
};
