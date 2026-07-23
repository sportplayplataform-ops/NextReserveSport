import { z, ZodSchema } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const registerPlayerSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  email: z.string().email('Correo electrónico inválido'),
  phone: z
    .string()
    .regex(
      /^(\+57)?[ -]?(3\d{2})[ -]?(\d{3})[ -]?(\d{4})$/,
      'Teléfono colombiano inválido'
    ),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string().min(1, 'Confirmación de contraseña requerida'),
  city: z.string().min(1, 'La ciudad es requerida'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const registerCompanySchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  email: z.string().email('Correo electrónico inválido'),
  phone: z
    .string()
    .regex(
      /^(\+57)?[ -]?(3\d{2})[ -]?(\d{3})[ -]?(\d{4})$/,
      'Teléfono colombiano inválido'
    ),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string().min(1, 'Confirmación de contraseña requerida'),
  nit: z
    .string()
    .regex(/^\d{9,10}$/, 'NIT debe tener entre 9 y 10 dígitos numéricos'),
  businessName: z.string().min(1, 'La razón social es requerida'),
  address: z.string().min(1, 'La dirección es requerida'),
  city: z.string().min(1, 'La ciudad es requerida'),
  department: z.string().min(1, 'El departamento es requerido'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const reservationSchema = z.object({
  companyId: z.number().positive('La empresa es requerida'),
  date: z.string().min(1, 'La fecha es requerida'),
  startTime: z.string().min(1, 'La hora de inicio es requerida'),
  endTime: z.string().min(1, 'La hora de fin es requerida'),
  playerName: z.string().min(1, 'El nombre del jugador es requerido'),
  playerEmail: z.string().email('Correo electrónico del jugador inválido'),
  playerPhone: z
    .string()
    .regex(
      /^(\+57)?[ -]?(3\d{2})[ -]?(\d{3})[ -]?(\d{4})$/,
      'Teléfono colombiano inválido'
    ),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterPlayerInput = z.infer<typeof registerPlayerSchema>;
export type RegisterCompanyInput = z.infer<typeof registerCompanySchema>;
export type ReservationInput = z.infer<typeof reservationSchema>;

interface ValidationResult<T> {
  success: boolean;
  data: T | null;
  errors: Record<string, string[]> | null;
}

export function validateWithSchema<T>(
  schema: ZodSchema<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data, errors: null };
  }

  const errors: Record<string, string[]> = {};
  for (const issue of result.error.issues) {
    const path = issue.path.join('.');
    if (!errors[path]) {
      errors[path] = [];
    }
    errors[path].push(issue.message);
  }

  return { success: false, data: null, errors };
}
