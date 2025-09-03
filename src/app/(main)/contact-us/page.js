'use client'
import Button from '@/app/ui/buttons/Button';
import Card from '@/app/ui/cards/Card';
import FormInput from '@/app/ui/inputs/FormInput';
import FormTextarea from '@/app/ui/inputs/FormTextArea';
import {
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User
} from 'lucide-react';
import { useState } from 'react';

// Reusable Components
const PageHeader = ({ title, subtitle, badge }) => (
  <div className="bg-white shadow-sm border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        {badge && (
          <div className="inline-flex items-center space-x-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{badge}</span>
          </div>
        )}
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          {title.split(' ').map((word, index) =>
            index === title.split(' ').length - 1 ? (
              <span key={index} className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                {word}
              </span>
            ) : (
              <span key={index}>{word} </span>
            )
          )}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">{subtitle}</p>
      </div>
    </div>
  </div>
);

const page = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Boutique",
      details: ["123 Luxury Lane", "Beverly Hills, CA 90210", "United States"],
      gradient: "from-rose-500 to-pink-600"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Mon-Sat: 9AM-8PM PST", "Sunday: 11AM-6PM PST"],
      gradient: "from-purple-500 to-rose-600"
    },
    {
      icon: Mail,
      title: "Email Support",
      details: ["hello@luxeperfumes.com", "Response within 24 hours", "Multilingual support"],
      gradient: "from-pink-500 to-rose-600"
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <Card className="p-12 text-center max-w-md mx-auto">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h2>
          <p className="text-gray-600 mb-6">Thank you for contacting us. We'll get back to you within 24 hours.</p>
          <Button onClick={() => setIsSubmitted(false)}>Send Another Message</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <PageHeader
        title="Contact Us"
        subtitle="We're here to help you find your perfect fragrance and answer any questions you may have"
        badge="Get in Touch"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <Card key={index} className="p-8 text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${info.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className={`${i === 0 ? 'font-semibold text-gray-900' : 'text-gray-600'} ${i > 0 ? 'text-sm' : ''}`}>
                    {detail}
                  </p>
                ))}
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <Card className="p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Send us a Message</h2>
              <p className="text-gray-600">Fill out the form below and our team will get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormInput
                  label="Full Name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  icon={User}
                  required
                  error={errors.name}
                />
                <FormInput
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  icon={Mail}
                  required
                  error={errors.email}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormInput
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  icon={Phone}
                />
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-900">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="order">Order Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
              </div>

              <FormInput
                label="Subject"
                placeholder="Brief description of your inquiry"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                icon={MessageCircle}
              />

              <FormTextarea
                label="Message"
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                required
                error={errors.message}
                rows={6}
              />

              <Button onClick={handleSubmit} size="lg" className="w-full" icon={Send}>
                Send Message
              </Button>
            </form>
          </Card>

          {/* Map & Additional Info */}
          <div className="space-y-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Visit Our Boutique</h3>
              <div className="aspect-video bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl mb-6 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-12 h-12 mx-auto mb-2" />
                  <p>Interactive Map Coming Soon</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-rose-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Store Hours</p>
                    <p className="text-sm text-gray-600">Mon-Sat: 9AM-8PM, Sun: 11AM-6PM</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-rose-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Direct Line</p>
                    <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-rose-600 to-pink-600 text-white">
              <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
              <p className="mb-6 opacity-90">
                For urgent inquiries or immediate assistance, our customer service team is available through live chat.
              </p>
              <Button variant="secondary" className="bg-white text-rose-600 hover:bg-gray-50">
                Start Live Chat
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
