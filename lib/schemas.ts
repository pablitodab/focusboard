import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Introduce un email válido."),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres.")
});

export const taskSchema = z.object({
  title: z.string().min(2, "El título es obligatorio."),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]),
  dueDate: z.string().optional(),
  status: z.enum(["todo", "in_progress", "done"]),
  tags: z.string().optional()
});

export const habitSchema = z.object({
  name: z.string().min(2, "El hábito debe tener nombre."),
  color: z.string().min(4),
  icon: z.string().min(1),
  frequency: z.string().min(2)
});

export const goalSchema = z.object({
  title: z.string().min(3, "El objetivo necesita un título."),
  description: z.string().optional(),
  progress: z.coerce.number().min(0).max(100),
  deadline: z.string().optional(),
  status: z.enum(["planned", "active", "done"]),
  subtasks: z.string().optional()
});

export const eventSchema = z.object({
  title: z.string().min(2, "El evento necesita un título."),
  startDate: z.string().min(1),
  endDate: z.string().min(1)
});
