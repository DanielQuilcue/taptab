import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, Zap } from 'lucide-react'
import { loginSchema, type LoginFormValues } from '../schemas/loginSchema'
import { useLogin } from '../hooks/useLogin'
import { cn } from '@/shared/lib/utils'

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { mutate: login, isPending } = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (data: LoginFormValues) => login(data)

  return (
    <div className="min-h-screen flex">

      {/* ── Panel izquierdo — Formulario ─────────────────────────────── */}
      <div className="flex-1 bg-white flex flex-col p-10">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-zinc-900 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-lg font-semibold text-zinc-900">TapTab</span>
        </div>

        {/* Contenido centrado */}
        <div className="flex-1 flex flex-col justify-center max-w-sm w-full mx-auto">

          <div className="mb-7">
            <h1 className="text-2xl font-bold text-zinc-900">Bienvenido de vuelta</h1>
            <p className="text-sm text-zinc-500 mt-1">
              Ingresa tus credenciales para acceder al terminal
            </p>
          </div>

          {/* ── Oculto: botones sociales — disponible para implementación futura ── */}
          <div className="hidden space-y-3 mb-6">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-zinc-200 rounded-md py-2.5 text-sm text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              Iniciar sesión con Google
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-zinc-200 rounded-md py-2.5 text-sm text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              Iniciar sesión con Facebook
            </button>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-zinc-200" />
              <span className="text-xs text-zinc-400">O continuar con email</span>
              <div className="flex-1 h-px bg-zinc-200" />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

            {/* Correo electrónico */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-700">
                Correo electrónico *
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="manager@taptab.app"
                  className={cn(
                    'w-full bg-white border rounded-md pl-9 pr-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors',
                    errors.email ? 'border-red-400 focus:ring-red-400' : 'border-zinc-200'
                  )}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Contraseña */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-zinc-700">
                  Contraseña *
                </label>
                {/* ── Oculto: olvidé contraseña — disponible para implementación futura ── */}
                <button type="button" className="hidden text-xs text-zinc-500 hover:underline">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••"
                  className={cn(
                    'w-full bg-white border rounded-md pl-9 pr-10 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-colors',
                    errors.password ? 'border-red-400 focus:ring-red-400' : 'border-zinc-200'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* ── Oculto: recuérdame — disponible para implementación futura ── */}
            <div className="hidden flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-zinc-600 cursor-pointer">
                <input type="checkbox" className="rounded border-zinc-300" />
                Recordarme
              </label>
            </div>

            {/* Botón de acceso */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-zinc-900 text-white rounded-md py-2.5 text-sm font-medium flex items-center justify-center gap-2 hover:bg-zinc-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isPending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Autenticando...
                </>
              ) : (
                'Iniciar sesión →'
              )}
            </button>

            {/* ── Oculto: crear cuenta — disponible para implementación futura ── */}
            <p className="hidden text-center text-sm text-zinc-500">
              ¿Nuevo en la plataforma?{' '}
              <button type="button" className="text-zinc-900 font-medium hover:underline">
                Crear una cuenta
              </button>
            </p>

            {/* ── Oculto: acceso rápido biométrico — disponible para implementación futura ── */}
            <div className="hidden">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-zinc-200" />
                <span className="text-xs text-zinc-400">ACCESO RÁPIDO</span>
                <div className="flex-1 h-px bg-zinc-200" />
              </div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <button type="button" className="flex items-center justify-center gap-2 border border-zinc-200 rounded-md py-2.5 text-sm text-zinc-600 hover:bg-zinc-50 transition-colors">
                  <span>🔐</span> Biométrico
                </button>
                <button type="button" className="flex items-center justify-center gap-2 border border-zinc-200 rounded-md py-2.5 text-sm text-zinc-600 hover:bg-zinc-50 transition-colors">
                  <span>😊</span> Face ID
                </button>
              </div>
            </div>

          </form>
        </div>

        {/* Pie del panel */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-zinc-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            Sistema seguro
          </p>
          <p className="text-xs text-zinc-400">v4.2.0-stable</p>
        </div>
      </div>

      {/* ── Panel derecho — Branding ──────────────────────────────────── */}
      <div className="hidden lg:flex w-[56%] bg-zinc-950 flex-col justify-between p-12 relative overflow-hidden">

        {/* Encabezado principal */}
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-tight max-w-lg">
            ¡Bienvenido de vuelta! Accede a tu terminal de gestión TapTab
          </h2>
          <p className="text-zinc-400 mt-4 text-base leading-relaxed max-w-md">
            Gestiona tus mesas, pedidos y turnos desde un solo lugar. Rápido, preciso y siempre disponible.
          </p>
        </div>

        {/* Marca de agua */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Zap size={420} className="text-zinc-800 opacity-40" />
        </div>

        {/* Tarjeta inferior */}
        <div className="relative z-10 bg-white rounded-2xl p-6 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-zinc-900 font-bold text-base leading-snug">
              Por favor ingresa tus credenciales
            </h3>
            <p className="text-zinc-500 text-sm mt-1 leading-relaxed">
              Conéctate con TapTab y gestiona tu bar o restaurante con eficiencia total. Datos en tiempo real.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-white bg-amber-400" />
                <div className="w-7 h-7 rounded-full border-2 border-white bg-teal-400" />
                <div className="w-7 h-7 rounded-full border-2 border-white bg-indigo-400" />
              </div>
              <span className="text-xs text-zinc-400">+500 establecimientos activos</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center shrink-0 mt-0.5">
            <Zap size={18} className="text-white" />
          </div>
        </div>

      </div>
    </div>
  )
}
