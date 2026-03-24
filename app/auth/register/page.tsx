import { RegisterForm } from '@/components/auth/register-form'
import { Brain } from 'lucide-react'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Brain className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">StudySync AI</span>
          </Link>
          <h1 className="text-2xl font-bold">Créer votre compte</h1>
          <p className="text-muted-foreground mt-2">Commencez à réviser plus intelligemment</p>
        </div>
        <RegisterForm />
        <p className="text-center text-sm text-muted-foreground">
          Vous avez déjà un compte ?{' '}
          <Link href="/auth/login" className="text-primary hover:underline font-medium">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  )
}
