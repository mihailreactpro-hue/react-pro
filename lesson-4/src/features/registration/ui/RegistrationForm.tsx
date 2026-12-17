import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registrationSchema, type RegistrationValues } from '../model/schema'
import styles from './RegistrationForm.module.css'

export function RegistrationForm() {
  const [registered, setRegistered] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      socialLinks: [{ url: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'socialLinks',
  })

  const onSubmit = handleSubmit(() => {
    setRegistered(true)
  })

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="username">Имя пользователя</label>
        <input
          id="username"
          type="text"
          placeholder="ivan_dev"
          {...register('username')}
        />
        {errors.username && (
          <span className={styles.error}>{errors.username.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="ivan@example.com"
          {...register('email')}
        />
        {errors.email && (
          <span className={styles.error}>{errors.email.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Пароль</label>
        <input
          id="password"
          type="password"
          placeholder="Минимум 6 символов"
          {...register('password')}
        />
        {errors.password && (
          <span className={styles.error}>{errors.password.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword">Подтверждение пароля</label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="Повторите пароль"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <span className={styles.error}>{errors.confirmPassword.message}</span>
        )}
      </div>

      <fieldset className={styles.links}>
        <legend>Социальные ссылки</legend>
        {fields.map((field, index) => (
          <div key={field.id} className={styles.linkRow}>
            <input
              type="text"
              placeholder="https://github.com/username"
              {...register(`socialLinks.${index}.url` as const)}
            />
            <button
              type="button"
              className={styles.removeButton}
              onClick={() => remove(index)}
            >
              Удалить
            </button>
            {errors.socialLinks?.[index]?.url && (
              <span className={styles.error}>
                {errors.socialLinks[index]?.url?.message}
              </span>
            )}
          </div>
        ))}
        <button
          type="button"
          className={styles.addButton}
          onClick={() => append({ url: '' })}
        >
          Добавить ссылку
        </button>
      </fieldset>

      <button type="submit" className={styles.submitButton}>
        Зарегистрироваться
      </button>

      {registered && (
        <p className={styles.success}>Регистрация успешно выполнена</p>
      )}
    </form>
  )
}