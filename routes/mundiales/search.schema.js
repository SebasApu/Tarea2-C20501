import { z } from "zod";

const schema = z.object({
  text: z.string()
    .trim()
    .min(1, "La búsqueda no puede estar vacía")
    .min(3, "Debe tener al menos 3 caracteres")
    .max(50, "No puede tener más de 50 caracteres")
    .transform(value => value.toLowerCase())
});

export default schema;
