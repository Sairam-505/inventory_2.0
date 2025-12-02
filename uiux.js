/*
Modern Minimal Business Website — UI/UX + React Starter
Preview: Single-file React component using Tailwind CSS utility classes.

Design notes (palette & typography):
- Primary: #0f172a (Slate-900) — deep anchor color
- Accent: #0ea5a4 (Teal-500) — call-to-action
- Muted: #64748b (Slate-500) — secondary text
- Surface / BG: #ffffff (White) & #f8fafc (slate-50) subtle
- Success: #10b981, Warning: #f59e0b, Danger: #ef4444

Typography:
- Headings: Inter / Inter-ExtraBold (use system fallbacks)
- Body: Inter / Inter-Regular
- Sizes: H1 36-48px, H2 28-34px, body 16px

UX Principles applied:
- Clear visual hierarchy (contrast, spacing, and large CTAs)
- One primary action per screen (login / sign up / contact)
- Progressive disclosure for account flows (login -> dashboard)
- Mobile-first responsive layout; accessible colors and focus states

Pages & Components included in this single-file starter:
- Header (logo, nav, login CTA)
- Hero (value prop + primary CTA)
- Features / Services
- LoginForm (email + password + remember + social buttons)
- Dashboard skeleton (after login)
- Footer

How to use:
- This component assumes Tailwind CSS is configured in the project.
- Paste into a React + Tailwind app (Vite / Next / CRA). Replace icons and logo as needed.

*/

import React, { useState } from 'react';

function IconLogo() {
  return (
    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold">B</div>
  );
}

function Header({ onOpenLogin }) {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <IconLogo />
        <div>
          <div className="font-semibold text-slate-900">BrandName</div>
          <div className="text-xs text-slate-500">Business tagline</div>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-slate-700">
        <a className="hover:text-slate-900" href="#features">Features</a>
        <a className="hover:text-slate-900" href="#pricing">Pricing</a>
        <a className="hover:text-slate-900" href="#contact">Contact</a>
        <button onClick={onOpenLogin} className="ml-2 px-4 py-2 rounded-md border border-slate-200 bg-white text-slate-900 hover:shadow-sm">Log in</button>
        <a href="#signup" className="ml-2 px-4 py-2 rounded-md bg-teal-500 text-white hover:opacity-95">Get Started</a>
      </nav>

      <div className="md:hidden">
        <button onClick={onOpenLogin} className="px-3 py-2 rounded-md border bg-white text-slate-900">Log in</button>
      </div>
    </header>
  );
}

function Hero({ onPrimary }) {
  return (
    <section className="w-full bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Modern tools to grow your business.</h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">All the essentials for running and scaling your operations — simple, secure, and designed to convert.</p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={onPrimary} className="px-6 py-3 rounded-md bg-teal-500 text-white text-sm font-medium shadow-md">Start free trial</button>
          <a href="#features" className="text-sm text-slate-700 hover:underline">See features</a>
        </div>

        <div className="mt-10 bg-slate-50 border border-slate-100 rounded-lg p-4 inline-block">
          <div className="text-xs text-slate-500">Trusted by</div>
          <div className="mt-3 flex items-center gap-6 justify-center opacity-80">
            <div className="text-sm font-medium text-slate-700">Acme Co</div>
            <div className="text-sm font-medium text-slate-700">FinCorp</div>
            <div className="text-sm font-medium text-slate-700">RetailX</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
      <div className="font-semibold text-slate-900">{title}</div>
      <p className="mt-2 text-sm text-slate-500">{desc}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">What you get</h2>
      <p className="text-slate-600 mt-2 max-w-2xl">A compact suite of tools that scales with your team — billing, users, analytics, and integrations.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard title="User Management" desc="Invite, manage roles, and set permissions for your team." />
        <FeatureCard title="Secure Billing" desc="PCI-compliant payments and flexible plans." />
        <FeatureCard title="Insights" desc="Actionable analytics to track revenue and growth." />
        <FeatureCard title="Integrations" desc="Connect the tools you already use via API and webhooks." />
        <FeatureCard title="Customization" desc="Branding, custom domains, and flexible theming." />
        <FeatureCard title="Support" desc="Priority support and onboarding for teams." />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-slate-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <IconLogo />
            <div>
              <div className="font-semibold text-slate-900">BrandName</div>
              <div className="text-xs text-slate-500">Helping businesses since 2020</div>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          <div>
            <div className="text-sm font-medium text-slate-900">Product</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>Features</li>
              <li>Pricing</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-medium text-slate-900">Company</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="text-sm text-slate-500">© {new Date().getFullYear()} BrandName. All rights reserved.</div>
      </div>
    </footer>
  );
}

function LoginForm({ onSuccess, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Mock login flow — replace with real API call
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    if (email === 'demo@brand.com' && password === 'password') {
      onSuccess({ name: 'Demo User', email });
    } else {
      setError('Invalid credentials. Try demo@brand.com / password');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-lg border">
      <div className="text-lg font-semibold text-slate-900">Log in to your account</div>
      <p className="text-sm text-slate-500 mt-2">Enter your credentials to continue.</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
        <label className="text-sm text-slate-600">Email</label>
        <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <label className="text-sm text-slate-600">Password</label>
        <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <div className="flex items-center justify-between text-sm text-slate-500">
          <label className="flex items-center gap-2"><input type="checkbox" /> Remember</label>
          <a href="#" className="hover:underline">Forgot?</a>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="mt-2 flex gap-2">
          <button type="submit" className="flex-1 px-4 py-2 rounded-md bg-teal-500 text-white" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Close</button>
        </div>

        <div className="mt-2 text-center text-sm text-slate-500">or continue with</div>
        <div className="mt-2 flex gap-2">
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">Google</button>
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">GitHub</button>
        </div>
      </form>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <div className="w-full min-h-[60vh] bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Welcome back, {user.name}</div>
          <div className="text-sm text-slate-500">Last signed in: a few minutes ago</div>
        </div>
        <div>
          <button onClick={onLogout} className="px-3 py-2 rounded-md border">Sign out</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Revenue</div>
          <div className="text-2xl font-bold text-slate-900">$12,340</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Active Users</div>
          <div className="text-2xl font-bold text-slate-900">1,204</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">New Signups</div>
          <div className="text-2xl font-bold text-slate-900">86</div>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm text-slate-700">Recent activity</div>
        <ul className="mt-2 space-y-2 text-sm text-slate-600">
          <li>Payment received — $120</li>
          <li>User invited — jane@company.com</li>
          <li>Integration enabled — Slack</li>
        </ul>
      </div>
    </div>
  );
}

export default function AppStarter() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const handleLoginSuccess = (userInfo) => {
    setUser(userInfo);
    setShowLogin(false);
  };

  const logout = () => setUser(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header onOpenLogin={openLogin} />

      {!user && (
        <main>
          <Hero onPrimary={openLogin} />
          <Features />

          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-bold">Ready to modernize your workflow?</h3>
                <p className="mt-2 text-slate-600">Start a free trial and see how BrandName helps your team reduce overhead while increasing revenue.</p>
                <div className="mt-4">
                  <button onClick={openLogin} className="px-4 py-2 rounded-md bg-teal-500 text-white">Create account</button>
                </div>
              </div>

              <div className="bg-white rounded-xl border p-4">
                <div className="text-sm text-slate-600">Demo account</div>
                <div className="mt-2 text-sm">Use <span className="font-medium">demo@brand.com</span> / <span className="font-medium">password</span></div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      )}

      {user && (
        <main className="max-w-6xl mx-auto px-6 py-10">
          <Dashboard user={user} onLogout={logout} />
          <div className="mt-6"><Footer /></div>
        </main>
      )}

      {showLogin && !user && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <LoginForm onSuccess={handleLoginSuccess} onClose={closeLogin} />
        </div>
      )}
    </div>
  );
}
/*
Modern Minimal Business Website — UI/UX + React Starter
Preview: Single-file React component using Tailwind CSS utility classes.

Design notes (palette & typography):
- Primary: #0f172a (Slate-900) — deep anchor color
- Accent: #0ea5a4 (Teal-500) — call-to-action
- Muted: #64748b (Slate-500) — secondary text
- Surface / BG: #ffffff (White) & #f8fafc (slate-50) subtle
- Success: #10b981, Warning: #f59e0b, Danger: #ef4444

Typography:
- Headings: Inter / Inter-ExtraBold (use system fallbacks)
- Body: Inter / Inter-Regular
- Sizes: H1 36-48px, H2 28-34px, body 16px

UX Principles applied:
- Clear visual hierarchy (contrast, spacing, and large CTAs)
- One primary action per screen (login / sign up / contact)
- Progressive disclosure for account flows (login -> dashboard)
- Mobile-first responsive layout; accessible colors and focus states

Pages & Components included in this single-file starter:
- Header (logo, nav, login CTA)
- Hero (value prop + primary CTA)
- Features / Services
- LoginForm (email + password + remember + social buttons)
- Dashboard skeleton (after login)
- Footer

How to use:
- This component assumes Tailwind CSS is configured in the project.
- Paste into a React + Tailwind app (Vite / Next / CRA). Replace icons and logo as needed.

*/

import React, { useState } from 'react';

function IconLogo() {
  return (
    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold">B</div>
  );
}

function Header({ onOpenLogin }) {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <IconLogo />
        <div>
          <div className="font-semibold text-slate-900">BrandName</div>
          <div className="text-xs text-slate-500">Business tagline</div>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-slate-700">
        <a className="hover:text-slate-900" href="#features">Features</a>
        <a className="hover:text-slate-900" href="#pricing">Pricing</a>
        <a className="hover:text-slate-900" href="#contact">Contact</a>
        <button onClick={onOpenLogin} className="ml-2 px-4 py-2 rounded-md border border-slate-200 bg-white text-slate-900 hover:shadow-sm">Log in</button>
        <a href="#signup" className="ml-2 px-4 py-2 rounded-md bg-teal-500 text-white hover:opacity-95">Get Started</a>
      </nav>

      <div className="md:hidden">
        <button onClick={onOpenLogin} className="px-3 py-2 rounded-md border bg-white text-slate-900">Log in</button>
      </div>
    </header>
  );
}

function Hero({ onPrimary }) {
  return (
    <section className="w-full bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Modern tools to grow your business.</h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">All the essentials for running and scaling your operations — simple, secure, and designed to convert.</p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={onPrimary} className="px-6 py-3 rounded-md bg-teal-500 text-white text-sm font-medium shadow-md">Start free trial</button>
          <a href="#features" className="text-sm text-slate-700 hover:underline">See features</a>
        </div>

        <div className="mt-10 bg-slate-50 border border-slate-100 rounded-lg p-4 inline-block">
          <div className="text-xs text-slate-500">Trusted by</div>
          <div className="mt-3 flex items-center gap-6 justify-center opacity-80">
            <div className="text-sm font-medium text-slate-700">Acme Co</div>
            <div className="text-sm font-medium text-slate-700">FinCorp</div>
            <div className="text-sm font-medium text-slate-700">RetailX</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
      <div className="font-semibold text-slate-900">{title}</div>
      <p className="mt-2 text-sm text-slate-500">{desc}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">What you get</h2>
      <p className="text-slate-600 mt-2 max-w-2xl">A compact suite of tools that scales with your team — billing, users, analytics, and integrations.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard title="User Management" desc="Invite, manage roles, and set permissions for your team." />
        <FeatureCard title="Secure Billing" desc="PCI-compliant payments and flexible plans." />
        <FeatureCard title="Insights" desc="Actionable analytics to track revenue and growth." />
        <FeatureCard title="Integrations" desc="Connect the tools you already use via API and webhooks." />
        <FeatureCard title="Customization" desc="Branding, custom domains, and flexible theming." />
        <FeatureCard title="Support" desc="Priority support and onboarding for teams." />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-slate-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <IconLogo />
            <div>
              <div className="font-semibold text-slate-900">BrandName</div>
              <div className="text-xs text-slate-500">Helping businesses since 2020</div>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          <div>
            <div className="text-sm font-medium text-slate-900">Product</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>Features</li>
              <li>Pricing</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-medium text-slate-900">Company</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="text-sm text-slate-500">© {new Date().getFullYear()} BrandName. All rights reserved.</div>
      </div>
    </footer>
  );
}

function LoginForm({ onSuccess, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Mock login flow — replace with real API call
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    if (email === 'demo@brand.com' && password === 'password') {
      onSuccess({ name: 'Demo User', email });
    } else {
      setError('Invalid credentials. Try demo@brand.com / password');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-lg border">
      <div className="text-lg font-semibold text-slate-900">Log in to your account</div>
      <p className="text-sm text-slate-500 mt-2">Enter your credentials to continue.</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
        <label className="text-sm text-slate-600">Email</label>
        <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <label className="text-sm text-slate-600">Password</label>
        <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <div className="flex items-center justify-between text-sm text-slate-500">
          <label className="flex items-center gap-2"><input type="checkbox" /> Remember</label>
          <a href="#" className="hover:underline">Forgot?</a>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="mt-2 flex gap-2">
          <button type="submit" className="flex-1 px-4 py-2 rounded-md bg-teal-500 text-white" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Close</button>
        </div>

        <div className="mt-2 text-center text-sm text-slate-500">or continue with</div>
        <div className="mt-2 flex gap-2">
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">Google</button>
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">GitHub</button>
        </div>
      </form>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <div className="w-full min-h-[60vh] bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Welcome back, {user.name}</div>
          <div className="text-sm text-slate-500">Last signed in: a few minutes ago</div>
        </div>
        <div>
          <button onClick={onLogout} className="px-3 py-2 rounded-md border">Sign out</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Revenue</div>
          <div className="text-2xl font-bold text-slate-900">$12,340</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Active Users</div>
          <div className="text-2xl font-bold text-slate-900">1,204</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">New Signups</div>
          <div className="text-2xl font-bold text-slate-900">86</div>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm text-slate-700">Recent activity</div>
        <ul className="mt-2 space-y-2 text-sm text-slate-600">
          <li>Payment received — $120</li>
          <li>User invited — jane@company.com</li>
          <li>Integration enabled — Slack</li>
        </ul>
      </div>
    </div>
  );
}

export default function AppStarter() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const handleLoginSuccess = (userInfo) => {
    setUser(userInfo);
    setShowLogin(false);
  };

  const logout = () => setUser(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header onOpenLogin={openLogin} />

      {!user && (
        <main>
          <Hero onPrimary={openLogin} />
          <Features />

          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-bold">Ready to modernize your workflow?</h3>
                <p className="mt-2 text-slate-600">Start a free trial and see how BrandName helps your team reduce overhead while increasing revenue.</p>
                <div className="mt-4">
                  <button onClick={openLogin} className="px-4 py-2 rounded-md bg-teal-500 text-white">Create account</button>
                </div>
              </div>

              <div className="bg-white rounded-xl border p-4">
                <div className="text-sm text-slate-600">Demo account</div>
                <div className="mt-2 text-sm">Use <span className="font-medium">demo@brand.com</span> / <span className="font-medium">password</span></div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      )}

      {user && (
        <main className="max-w-6xl mx-auto px-6 py-10">
          <Dashboard user={user} onLogout={logout} />
          <div className="mt-6"><Footer /></div>
        </main>
      )}

      {showLogin && !user && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <LoginForm onSuccess={handleLoginSuccess} onClose={closeLogin} />
        </div>
      )}
    </div>
  );
}
/*
Modern Minimal Business Website — UI/UX + React Starter
Preview: Single-file React component using Tailwind CSS utility classes.

Design notes (palette & typography):
- Primary: #0f172a (Slate-900) — deep anchor color
- Accent: #0ea5a4 (Teal-500) — call-to-action
- Muted: #64748b (Slate-500) — secondary text
- Surface / BG: #ffffff (White) & #f8fafc (slate-50) subtle
- Success: #10b981, Warning: #f59e0b, Danger: #ef4444

Typography:
- Headings: Inter / Inter-ExtraBold (use system fallbacks)
- Body: Inter / Inter-Regular
- Sizes: H1 36-48px, H2 28-34px, body 16px

UX Principles applied:
- Clear visual hierarchy (contrast, spacing, and large CTAs)
- One primary action per screen (login / sign up / contact)
- Progressive disclosure for account flows (login -> dashboard)
- Mobile-first responsive layout; accessible colors and focus states

Pages & Components included in this single-file starter:
- Header (logo, nav, login CTA)
- Hero (value prop + primary CTA)
- Features / Services
- LoginForm (email + password + remember + social buttons)
- Dashboard skeleton (after login)
- Footer

How to use:
- This component assumes Tailwind CSS is configured in the project.
- Paste into a React + Tailwind app (Vite / Next / CRA). Replace icons and logo as needed.

*/

import React, { useState } from 'react';

function IconLogo() {
  return (
    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold">B</div>
  );
}

function Header({ onOpenLogin }) {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <IconLogo />
        <div>
          <div className="font-semibold text-slate-900">BrandName</div>
          <div className="text-xs text-slate-500">Business tagline</div>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-slate-700">
        <a className="hover:text-slate-900" href="#features">Features</a>
        <a className="hover:text-slate-900" href="#pricing">Pricing</a>
        <a className="hover:text-slate-900" href="#contact">Contact</a>
        <button onClick={onOpenLogin} className="ml-2 px-4 py-2 rounded-md border border-slate-200 bg-white text-slate-900 hover:shadow-sm">Log in</button>
        <a href="#signup" className="ml-2 px-4 py-2 rounded-md bg-teal-500 text-white hover:opacity-95">Get Started</a>
      </nav>

      <div className="md:hidden">
        <button onClick={onOpenLogin} className="px-3 py-2 rounded-md border bg-white text-slate-900">Log in</button>
      </div>
    </header>
  );
}

function Hero({ onPrimary }) {
  return (
    <section className="w-full bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Modern tools to grow your business.</h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">All the essentials for running and scaling your operations — simple, secure, and designed to convert.</p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={onPrimary} className="px-6 py-3 rounded-md bg-teal-500 text-white text-sm font-medium shadow-md">Start free trial</button>
          <a href="#features" className="text-sm text-slate-700 hover:underline">See features</a>
        </div>

        <div className="mt-10 bg-slate-50 border border-slate-100 rounded-lg p-4 inline-block">
          <div className="text-xs text-slate-500">Trusted by</div>
          <div className="mt-3 flex items-center gap-6 justify-center opacity-80">
            <div className="text-sm font-medium text-slate-700">Acme Co</div>
            <div className="text-sm font-medium text-slate-700">FinCorp</div>
            <div className="text-sm font-medium text-slate-700">RetailX</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
      <div className="font-semibold text-slate-900">{title}</div>
      <p className="mt-2 text-sm text-slate-500">{desc}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">What you get</h2>
      <p className="text-slate-600 mt-2 max-w-2xl">A compact suite of tools that scales with your team — billing, users, analytics, and integrations.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard title="User Management" desc="Invite, manage roles, and set permissions for your team." />
        <FeatureCard title="Secure Billing" desc="PCI-compliant payments and flexible plans." />
        <FeatureCard title="Insights" desc="Actionable analytics to track revenue and growth." />
        <FeatureCard title="Integrations" desc="Connect the tools you already use via API and webhooks." />
        <FeatureCard title="Customization" desc="Branding, custom domains, and flexible theming." />
        <FeatureCard title="Support" desc="Priority support and onboarding for teams." />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-slate-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <IconLogo />
            <div>
              <div className="font-semibold text-slate-900">BrandName</div>
              <div className="text-xs text-slate-500">Helping businesses since 2020</div>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          <div>
            <div className="text-sm font-medium text-slate-900">Product</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>Features</li>
              <li>Pricing</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-medium text-slate-900">Company</div>
            <ul className="mt-2 text-slate-600 text-sm">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="text-sm text-slate-500">© {new Date().getFullYear()} BrandName. All rights reserved.</div>
      </div>
    </footer>
  );
}

function LoginForm({ onSuccess, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Mock login flow — replace with real API call
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    if (email === 'demo@brand.com' && password === 'password') {
      onSuccess({ name: 'Demo User', email });
    } else {
      setError('Invalid credentials. Try demo@brand.com / password');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-lg border">
      <div className="text-lg font-semibold text-slate-900">Log in to your account</div>
      <p className="text-sm text-slate-500 mt-2">Enter your credentials to continue.</p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
        <label className="text-sm text-slate-600">Email</label>
        <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <label className="text-sm text-slate-600">Password</label>
        <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-300" />

        <div className="flex items-center justify-between text-sm text-slate-500">
          <label className="flex items-center gap-2"><input type="checkbox" /> Remember</label>
          <a href="#" className="hover:underline">Forgot?</a>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="mt-2 flex gap-2">
          <button type="submit" className="flex-1 px-4 py-2 rounded-md bg-teal-500 text-white" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Close</button>
        </div>

        <div className="mt-2 text-center text-sm text-slate-500">or continue with</div>
        <div className="mt-2 flex gap-2">
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">Google</button>
          <button type="button" className="flex-1 px-3 py-2 rounded-md border">GitHub</button>
        </div>
      </form>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <div className="w-full min-h-[60vh] bg-white rounded-xl border p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Welcome back, {user.name}</div>
          <div className="text-sm text-slate-500">Last signed in: a few minutes ago</div>
        </div>
        <div>
          <button onClick={onLogout} className="px-3 py-2 rounded-md border">Sign out</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Revenue</div>
          <div className="text-2xl font-bold text-slate-900">$12,340</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">Active Users</div>
          <div className="text-2xl font-bold text-slate-900">1,204</div>
        </div>
        <div className="p-4 border rounded-md">
          <div className="text-sm text-slate-500">New Signups</div>
          <div className="text-2xl font-bold text-slate-900">86</div>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm text-slate-700">Recent activity</div>
        <ul className="mt-2 space-y-2 text-sm text-slate-600">
          <li>Payment received — $120</li>
          <li>User invited — jane@company.com</li>
          <li>Integration enabled — Slack</li>
        </ul>
      </div>
    </div>
  );
}

export default function AppStarter() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const handleLoginSuccess = (userInfo) => {
    setUser(userInfo);
    setShowLogin(false);
  };

  const logout = () => setUser(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header onOpenLogin={openLogin} />

      {!user && (
        <main>
          <Hero onPrimary={openLogin} />
          <Features />

          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-bold">Ready to modernize your workflow?</h3>
                <p className="mt-2 text-slate-600">Start a free trial and see how BrandName helps your team reduce overhead while increasing revenue.</p>
                <div className="mt-4">
                  <button onClick={openLogin} className="px-4 py-2 rounded-md bg-teal-500 text-white">Create account</button>
                </div>
              </div>

              <div className="bg-white rounded-xl border p-4">
                <div className="text-sm text-slate-600">Demo account</div>
                <div className="mt-2 text-sm">Use <span className="font-medium">demo@brand.com</span> / <span className="font-medium">password</span></div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      )}

      {user && (
        <main className="max-w-6xl mx-auto px-6 py-10">
          <Dashboard user={user} onLogout={logout} />
          <div className="mt-6"><Footer /></div>
        </main>
      )}

      {showLogin && !user && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <LoginForm onSuccess={handleLoginSuccess} onClose={closeLogin} />
        </div>
      )}
    </div>
  );
}
