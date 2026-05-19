/**
 * Login Page — Premium SaaS-style authentication
 * Features: Animated gradient bg, glassmorphism card, feature showcase, micro-animations
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, LogIn, Loader2, Eye, EyeOff, Brain, Zap, BarChart3, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { useAuth } from '../hooks/useAuth';
import { validateLoginForm } from '../utils/validators';
import toast from 'react-hot-toast';
import Particles from '../components/common/Particles';

// Floating orb component for animated background
function FloatingOrb({ size, color, x, y, delay }) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-30"
      style={{ width: size, height: size, background: color, left: x, top: y }}
      animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.9, 1] }}
      transition={{ duration: 12, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

// Feature card for left panel
function FeatureItem({ icon: Icon, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex gap-4 items-start"
    >
      <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center shrink-0 border border-white/10">
        <Icon className="h-5 w-5 text-indigo-300" />
      </div>
      <div>
        <h3 className="font-semibold text-white text-sm">{title}</h3>
        <p className="text-indigo-200/70 text-xs mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: ve } = validateLoginForm(form);
    if (!isValid) { setErrors(ve); return; }
    setLoading(true);
    try {
      await login(form);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background overflow-hidden">
      {/* ===== LEFT PANEL — Feature Showcase (hidden on mobile) ===== */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-950 p-12 flex-col justify-between">
        {/* ReactBits Particles Background */}
        <Particles
          particleCount={250}
          particleSpread={12}
          speed={0.08}
          particleColors={['#6366f1', '#8b5cf6', '#a78bfa', '#818cf8', '#c4b5fd']}
          moveParticlesOnHover={false}
          particleHoverFactor={2}
          alphaParticles={true}
          particleBaseSize={120}
          sizeRandomness={1.5}
          cameraDistance={22}
        />

        {/* Content */}
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">SmartComplaint AI</span>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-indigo-200/60 text-sm mt-1">
            Intelligent Complaint Management Platform
          </motion.p>
        </div>

        <div className="relative z-10 space-y-6">
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-3xl font-bold text-white leading-tight">
            Smarter complaints.<br />
            <span className="text-indigo-300">Faster resolutions.</span>
          </motion.h2>

          <div className="space-y-5">
            <FeatureItem icon={Brain} title="AI-Powered Analysis" desc="Auto-detect priority, department routing, and urgency scores" delay={0.5} />
            <FeatureItem icon={Zap} title="Instant Processing" desc="Complaints analyzed in seconds with smart categorization" delay={0.6} />
            <FeatureItem icon={BarChart3} title="Analytics Dashboard" desc="Real-time insights with interactive charts and stats" delay={0.7} />
            <FeatureItem icon={Lock} title="Secure & Private" desc="JWT authentication with encrypted password storage" delay={0.8} />
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="relative z-10">
          <p className="text-indigo-300/50 text-xs">© 2026 SmartComplaint AI — MERN Stack Project</p>
        </motion.div>
      </div>

      {/* ===== RIGHT PANEL — Login Form ===== */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Mobile logo */}
          <div className="text-center mb-8 lg:hidden">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary mb-3">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">SmartComplaint AI</h1>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-2xl md:text-3xl font-bold">
              Welcome back
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-muted-foreground mt-2">
              Sign in to your account to continue
            </motion.p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" id="login-form">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className={`relative rounded-lg transition-all duration-300 ${focused === 'email' ? 'ring-2 ring-primary/50' : ''}`}>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }); }}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  className={`h-12 text-base ${errors.email ? 'border-destructive' : ''}`}
                />
              </div>
              {errors.email && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-destructive">{errors.email}</motion.p>}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className={`relative rounded-lg transition-all duration-300 ${focused === 'password' ? 'ring-2 ring-primary/50' : ''}`}>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: '' }); }}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused('')}
                  className={`h-12 text-base pr-12 ${errors.password ? 'border-destructive' : ''}`}
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-destructive">{errors.password}</motion.p>}
            </motion.div>

            {/* Demo credentials */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="rounded-xl bg-muted/50 border border-border/50 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Demo Credentials</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button type="button" className="text-left rounded-lg bg-background/80 border p-2 hover:border-primary/50 transition-colors" onClick={() => setForm({ email: 'admin@example.com', password: 'admin123' })}>
                  <span className="font-medium text-primary">Admin</span>
                  <p className="text-muted-foreground mt-0.5">admin@example.com</p>
                </button>
                <button type="button" className="text-left rounded-lg bg-background/80 border p-2 hover:border-primary/50 transition-colors" onClick={() => setForm({ email: 'rahul@example.com', password: 'user123' })}>
                  <span className="font-medium text-primary">User</span>
                  <p className="text-muted-foreground mt-0.5">rahul@example.com</p>
                </button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <Button type="submit" className="w-full h-12 text-base font-semibold group" disabled={loading} id="login-btn">
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...</>
                ) : (
                  <>Sign In <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </Button>
            </motion.div>
          </form>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="text-center mt-8 text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-primary font-semibold hover:underline">Create account</Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
