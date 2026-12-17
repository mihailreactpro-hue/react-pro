import { RegistrationForm } from 'features/registration'
import { SubscribeWizard } from 'features/subscribe'

export function RegistrationPage() {
  return (
    <main>
      <h1>Регистрация</h1>
      <RegistrationForm />
      <SubscribeWizard />
    </main>
  )
}