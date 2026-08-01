// LoginPage.jsx
import { SignIn } from '@clerk/clerk-react'
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-xl mx-auto mb-3">SG</div>
          <h1 className="text-2xl font-black text-white">Welcome Back</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to your SkillGapPro account</p>
        </div>
        <SignIn
          appearance={{
            elements: {
              rootBox: 'w-full',
              card: 'bg-dark-800 border border-dark-600 rounded-2xl shadow-none',
              headerTitle: 'text-white font-bold',
              headerSubtitle: 'text-slate-400',
              formButtonPrimary: 'bg-brand-600 hover:bg-brand-700 text-white font-semibold',
              formFieldInput: 'bg-dark-700 border-dark-500 text-slate-100 rounded-xl',
              formFieldLabel: 'text-slate-400',
              footerAction: 'text-slate-400',
              footerActionLink: 'text-brand-400 hover:text-brand-300',
              identityPreviewText: 'text-slate-300',
              dividerText: 'text-slate-500',
            },
          }}
          redirectUrl="/student"
          afterSignInUrl="/student"
        />
      </div>
    </div>
  )
}
