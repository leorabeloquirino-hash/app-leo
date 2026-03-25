import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { isValidEmail } from '@/lib/utils'

export default function ForgotPasswordPage() {
  const { resetPassword, loading, error } = useAuthStore()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [validationError, setValidationError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError('')

    if (!email) {
      setValidationError('Email é obrigatório')
      return
    }

    if (!isValidEmail(email)) {
      setValidationError('Email inválido')
      return
    }

    try {
      await resetPassword(email)
      setSent(true)
    } catch (error) {
      console.error('Password reset failed:', error)
    }
  }

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-full max-w-md px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Verifique seu Email</h1>
            <p className="text-muted-foreground mb-6">
              Enviamos um link de recuperação de senha para {email}. Clique no link
              para redefinir sua senha.
            </p>
            <Link
              to="/login"
              className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium"
            >
              Voltar ao Login
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md px-4">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Recuperar Senha</h1>
          <p className="text-muted-foreground">
            Digite seu email para receber um link de recuperação
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {validationError && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
              {validationError}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {loading ? 'Enviando...' : 'Enviar Link'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Lembrou a senha?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Voltar ao Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
