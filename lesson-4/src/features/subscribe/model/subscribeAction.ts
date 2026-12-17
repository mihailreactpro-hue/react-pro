export type SubscribeState = {
  status: 'idle' | 'error' | 'success'
  message: string
}

export const initialSubscribeState: SubscribeState = {
  status: 'idle',
  message: '',
}

export async function subscribeAction(
  _prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = String(formData.get('email') ?? '').trim()

  if (!email) {
    return { status: 'error', message: 'Email не указан' }
  }

  if (!email.includes('@')) {
    return { status: 'error', message: 'Некорректный email' }
  }

  await new Promise((resolve) => setTimeout(resolve, 800))

  return { status: 'success', message: `Подписка оформлена: ${email}` }
}