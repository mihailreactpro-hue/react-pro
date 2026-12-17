import { z } from 'zod'

export const registrationSchema = z
  .object({
    username: z.string().min(1, 'Укажите имя пользователя'),
    email: z
      .string()
      .min(1, 'Укажите email')
      .refine((value) => value.includes('@'), 'Email должен содержать @'),
    password: z.string().min(6, 'Пароль должен быть не менее 6 символов'),
    confirmPassword: z.string().min(1, 'Подтвердите пароль'),
    socialLinks: z.array(
      z.object({
        url: z.string().url('Некорректный URL'),
      }),
    ),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

export type RegistrationValues = z.infer<typeof registrationSchema>