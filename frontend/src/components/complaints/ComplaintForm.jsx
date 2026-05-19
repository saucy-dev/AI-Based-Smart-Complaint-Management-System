/**
 * Complaint Form Component
 * Full form with validation, category selection, and loading state
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Label } from '../ui/Label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { COMPLAINT_CATEGORIES } from '../../utils/constants';
import { validateComplaintForm } from '../../utils/validators';
import { useAuth } from '../../hooks/useAuth';

export default function ComplaintForm({ onSubmit, loading }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    title: '',
    description: '',
    category: '',
    location: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateComplaintForm(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email' },
    { name: 'title', label: 'Complaint Title', type: 'text', placeholder: 'Brief title for your complaint' },
    { name: 'location', label: 'Location', type: 'text', placeholder: 'e.g., Sector 15, Ghaziabad' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <CardHeader>
          <CardTitle>Register New Complaint</CardTitle>
          <CardDescription>Fill in the details below. AI will automatically analyze your complaint.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5" id="complaint-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name}>{field.label}</Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    className={errors[field.name] ? 'border-destructive' : ''}
                  />
                  {errors[field.name] && (
                    <p className="text-xs text-destructive">{errors[field.name]}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Category Select */}
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={errors.category ? 'border-destructive' : ''}
              >
                <option value="">Select a category</option>
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Select>
              {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe your complaint in detail..."
                value={form.description}
                onChange={handleChange}
                className={errors.description ? 'border-destructive' : ''}
                rows={5}
              />
              <div className="flex justify-between">
                {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
                <p className="text-xs text-muted-foreground ml-auto">{form.description.length}/2000</p>
              </div>
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full" size="lg" disabled={loading} id="submit-complaint-btn">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting & Analyzing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Complaint
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
