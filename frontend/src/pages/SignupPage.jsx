/**
 * Signup Page — Premium SaaS-style registration
 * Features: Animated gradient bg, glassmorphism card, feature showcase, micro-animations
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, UserPlus, Loader2, Eye, EyeOff, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { useAuth } from '../hooks/useAuth';
import { validateSignupForm } from '../utils/validators';
import toast from 'react-hot-toast';
import Particles from '../components/common/Particles';

// Floating orb for background animation
function FloatingOrb({ size, color, x, y, delay }) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-30"
      style={{ width: size, height: size, background: color, left: x, top: y }}
      animate={{ x: [0, -25, 30, 0], y: [0, 30, -20, 0], scale: [1, 0.9, 1.1, 1] }}
      transition={{ duration: 14, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

// Benefit check item for left panel
function BenefitItem({ text, delay }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="flex items-center gap-3 text-sm text-indigo-100/80"
    >
      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
      {text}
    </motion.li>
  );
}

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: ve } = validateSignupForm(form);
    if (!isValid) { setErrors(ve); return; }
    setLoading(true);
    try {
      await signup(form);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const p = form.password;
    if (!p) return { text: '', color: '', width: '0%' };
    if (p.length < 4) return { text: 'Weak', color: 'bg-red-500', width: '25%' };
    if (p.length < 6) return { text: 'Fair', color: 'bg-amber-500', width: '50%' };
    if (p.length < 8) return { text: 'Good', color: 'bg-blue-500', width: '75%' };
    return { text: 'Strong', color: 'bg-emerald-500', width: '100%' };
  };
  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen flex bg-background overflow-hidden">
      {/* ===== LEFT PANEL — Feature Showcase ===== */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-gradient-to-br from-violet-950 via-indigo-900 to-indigo-950 p-12 flex-col justify-between">
        {/* ReactBits Particles Background */}
        <Particles
          particleCount={200}
          particleSpread={10}
          speed={0.06}
          particleColors={['#8b5cf6', '#a78bfa', '#c4b5fd', '#6366f1', '#ddd6fe']}
          moveParticlesOnHover={false}
          particleHoverFactor={2}
          alphaParticles={true}
          particleBaseSize={100}
          sizeRandomness={1.5}
          cameraDistance={25}
        />

        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">SmartComplaint AI</span>
          </motion.div>
        </div>

        <div className="relative z-10 space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-3xl font-bold text-white leading-tight">
              Join thousands of<br />
              <span className="text-violet-300">smart citizens</span>
            </h2>
            <p className="text-indigo-200/60 mt-3 text-sm leading-relaxed">
              Register to file complaints, track resolutions, and get AI-powered insights on civic issues.
            </p>
          </motion.div>

          <ul className="space-y-4">
            <BenefitItem text="AI-powered complaint analysis & priority detection" delay={0.5} />
            <BenefitItem text="Real-time status tracking & notifications" delay={0.6} />
            <BenefitItem text="Auto department routing & response" delay={0.7} />
            <BenefitItem text="Analytics dashboard with smart insights" delay={0.8} />
            <BenefitItem text="100% free — no hidden charges" delay={0.9} />
          </ul>

          {/* Social proof */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-center gap-3 bg-white/5 backdrop-blur rounded-xl border border-white/10 p-4">
            <div className="flex -space-x-2">
              {['🧑', '👩', '👨', '👩‍💼'].map((e, i) => (
                <div key={i} className="h-8 w-8 rounded-full bg-indigo-800 border-2 border-indigo-900 flex items-center justify-center text-sm">{e}</div>
              ))}
            </div>
            <div>
              <p className="text-white text-sm font-medium">500+ complaints resolved</p>
              <p className="text-indigo-300/60 text-xs">Join the community</p>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="relative z-10">
          <p className="text-indigo-300/50 text-xs">© 2026 SmartComplaint AI — MERN Stack Project</p>
        </motion.div>
      </div>

      {/* ===== RIGHT PANEL — Signup Form ===== */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
        <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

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

          <div className="mb-8">
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-2xl md:text-3xl font-bold">
              Create your account
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-muted-foreground mt-2">
              Start managing complaints with AI
            </motion.p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="signup-form">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <div className={`relative rounded-lg transition-all duration-300 ${focused === 'name' ? 'ring-2 ring-primary/50' : ''}`}>
                <Input id="name" placeholder="John Doe" value={form.name} onChange={handleChange('name')} onFocus={() => setFocused('name')} onBlur={() => setFocused('')} className={`h-12 text-base ${errors.name ? 'border-destructive' : ''}`} />
              </div>
              {errors.name && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive">{errors.name}</motion.p>}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className={`relative rounded-lg transition-all duration-300 ${focused === 'email' ? 'ring-2 ring-primary/50' : ''}`}>
                <Input id="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange('email')} onFocus={() => setFocused('email')} onBlur={() => setFocused('')} className={`h-12 text-base ${errors.email ? 'border-destructive' : ''}`} />
              </div>
              {errors.email && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive">{errors.email}</motion.p>}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className={`relative rounded-lg transition-all duration-300 ${focused === 'password' ? 'ring-2 ring-primary/50' : ''}`}>
                <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Min 6 characters" value={form.password} onChange={handleChange('password')} onFocus={() => setFocused('password')} onBlur={() => setFocused('')} className={`h-12 text-base pr-12 ${errors.password ? 'border-destructive' : ''}`} />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive">{errors.password}</motion.p>}
              {/* Password strength bar */}
              {form.password && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div className={`h-full ${strength.color} rounded-full`} initial={{ width: 0 }} animate={{ width: strength.width }} transition={{ duration: 0.3 }} />
                  </div>
                  <p className="text-xs text-muted-foreground">Password strength: <span className="font-medium">{strength.text}</span></p>
                </motion.div>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <Button type="submit" className="w-full h-12 text-base font-semibold group" disabled={loading} id="signup-btn">
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</>
                ) : (
                  <>Create Account <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </Button>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-xs text-center text-muted-foreground">
              By creating an account, you agree to our Terms of Service
            </motion.p>
          </form>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-center mt-8 text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
