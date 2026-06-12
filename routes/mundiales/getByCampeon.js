import * as mundiales from "../../data/mundiales.js";

export const getByCampeon = (req, res) => {
  const resultados = mundiales.getByCampeon(req.params.pais);
  res.json(resultados);
};
