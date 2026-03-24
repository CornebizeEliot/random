import { LoginForm } from '@/components/auth/login-form'
import { Brain } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Brain className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">StudySync AI</span>
          </Link>
          <h1 className="text-2xl font-bold">Bon retour !</h1>
          <p className="text-muted-foreground mt-2">Connectez-vous à votre compte</p>
        </div>
        <LoginForm />
        <p className="text-center text-sm text-muted-foreground">
          Pas encore de compte ?{' '}
          <Link href="/auth/register" className="text-primary hover:underline font-medium">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  )
}
