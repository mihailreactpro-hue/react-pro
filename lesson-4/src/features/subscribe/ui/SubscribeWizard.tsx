import { useActionState, useState } from 'react'
import {
  subscribeAction,
  initialSubscribeState,
} from '../model/subscribeAction'
import styles from './SubscribeWizard.module.css'

export function SubscribeWizard() {
  const [step, setStep] = useState<1 | 2>(1)
  const [email, setEmail] = useState('')
  const [stepError, setStepError] = useState('')

  const [state, formAction, isPending] = useActionState(
    subscribeAction,
    initialSubscribeState,
  )

  const handleNext = () => {
    const value = email.trim()
    if (!value) {
      setStepError('Email не указан')
      return
    }
    if (!value.includes('@')) {
      setStepError('Некорректный email')
      return
    }
    setStepError('')
    setStep(2)
  }

  return (
    <section className={styles.wizard}>
      <h2>Подписка</h2>

      {state.status === 'success' ? (
        <p className={styles.success}>{state.message}</p>
      ) : step === 1 ? (
        <div className={styles.step}>
          <p className={styles.stepTitle}>Шаг 1 из 2 — введите email</p>
          <label htmlFor="subscribeEmail">Email</label>
          <input
            id="subscribeEmail"
            type="email"
            value={email}
            placeholder="ivan@example.com"
            onChange={(event) => setEmail(event.target.value)}
          />
          {stepError && <span className={styles.error}>{stepError}</span>}
          <button type="button" onClick={handleNext}>
            Далее
          </button>
        </div>
      ) : (
        <form action={formAction} className={styles.step}>
          <p className={styles.stepTitle}>Шаг 2 из 2 — подтвердите подписку</p>
          <p>
            Подписаться на рассылку для <strong>{email}</strong>?
          </p>
          <input type="hidden" name="email" value={email} />
          {state.status === 'error' && (
            <span className={styles.error}>{state.message}</span>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => setStep(1)}
              disabled={isPending}
            >
              Назад
            </button>
            <button type="submit" disabled={isPending}>
              {isPending ? 'Отправка…' : 'Подтвердить'}
            </button>
          </div>
          {isPending && <span className={styles.pending}>Отправка…</span>}
        </form>
      )}
    </section>
  )
}