import * as mundiales from "../../data/mundiales.js";

export const getAll = (req, res) => {
  const isFull = req.query.include === "full";
  const contents = isFull ? mundiales.getAllFull() : mundiales.getAll();
  res.json(contents);
};
