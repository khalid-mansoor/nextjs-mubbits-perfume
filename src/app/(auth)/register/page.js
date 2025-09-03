'use client'
import Button from '@/app/ui/buttons/Button';
import Card from '@/app/ui/cards/Card';
import FormInput from '@/app/ui/inputs/FormInput';
import {
    CheckCircle,
    Eye,
    EyeOff,
    Lock,
    Mail,
    Shield,
    Sparkles,
    User,
    UserPlus
} from 'lucide-react';
import { useState } from 'react';



const page = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const [signupData, setSignupData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
        subscribeNewsletter: true
    });

    const [errors, setErrors] = useState({});

    const handleLoginChange = (field, value) => {
        setLoginData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleSignupChange = (field, value) => {
        setSignupData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const validateLogin = () => {
        const newErrors = {};
        if (!loginData.email.trim()) newErrors.email = 'Email is required';
        if (!loginData.password.trim()) newErrors.password = 'Password is required';
        return newErrors;
    };

    const validateSignup = () => {
        const newErrors = {};
        if (!signupData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!signupData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!signupData.email.trim()) newErrors.email = 'Email is required';
        if (!signupData.password.trim()) newErrors.password = 'Password is required';
        if (signupData.password !== signupData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!signupData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = isLogin ? validateLogin() : validateSignup();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    const benefits = [
        {
            icon: Shield,
            title: "Exclusive Access",
            description: "Get early access to new releases and limited edition fragrances",
            gradient: "from-rose-500 to-pink-600"
        },
        {
            icon: Sparkles,
            title: "Member Rewards",
            description: "Earn points on every purchase and unlock special discounts",
            gradient: "from-purple-500 to-rose-600"
        },
        {
            icon: User,
            title: "Personalized Experience",
            description: "Receive tailored recommendations based on your preferences",
            gradient: "from-pink-500 to-rose-600"
        }
    ];

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
                <Card className="p-12 text-center max-w-md mx-auto">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        {isLogin ? 'Welcome Back!' : 'Account Created!'}
                    </h2>
                    <p className="text-gray-600 mb-6">
                        {isLogin
                            ? 'You have been successfully logged in to your account.'
                            : 'Your account has been created successfully. Welcome to our community!'
                        }
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>Continue Shopping</Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Login/Signup Form */}
                    <Card className="p-8">
                        <div className="mb-8">
                            <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
                                <button
                                    onClick={() => setIsLogin(true)}
                                    className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${isLogin
                                        ? 'bg-white text-rose-600 shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={() => setIsLogin(false)}
                                    className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${!isLogin
                                        ? 'bg-white text-rose-600 shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Sign Up
                                </button>
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                {isLogin ? 'Welcome Back' : 'Create Your Account'}
                            </h2>
                            <p className="text-gray-600">
                                {isLogin
                                    ? 'Enter your credentials to access your account'
                                    : 'Fill in your details to get started'
                                }
                            </p>
                        </div>

                        <div className="space-y-6">
                            {isLogin ? (

                                <>
                                    <FormInput
                                        label="Email Address"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={loginData.email}
                                        onChange={(e) => handleLoginChange('email', e.target.value)}
                                        icon={Mail}
                                        required
                                        error={errors.email}
                                    />

                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-900">Password</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Lock className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Enter your password"
                                                value={loginData.password}
                                                onChange={(e) => handleLoginChange('password', e.target.value)}
                                                className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 ${errors.password ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                                ) : (
                                                    <Eye className="h-5 w-5 text-gray-400" />
                                                )}
                                            </button>
                                        </div>
                                        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <input
                                                id="remember-me"
                                                type="checkbox"
                                                checked={loginData.rememberMe}
                                                onChange={(e) => handleLoginChange('rememberMe', e.target.checked)}
                                                className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="remember-me" className="ml-2 text-sm text-gray-600">
                                                Remember me
                                            </label>
                                        </div>
                                        <a href="#" className="text-sm text-rose-600 hover:text-rose-500">
                                            Forgot password?
                                        </a>
                                    </div>
                                </>
                            ) : (

                                <>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <FormInput
                                            label="First Name"
                                            placeholder="Enter first name"
                                            value={signupData.firstName}
                                            onChange={(e) => handleSignupChange('firstName', e.target.value)}
                                            icon={User}
                                            required
                                            error={errors.firstName}
                                        />
                                        <FormInput
                                            label="Last Name"
                                            placeholder="Enter last name"
                                            value={signupData.lastName}
                                            onChange={(e) => handleSignupChange('lastName', e.target.value)}
                                            icon={User}
                                            required
                                            error={errors.lastName}
                                        />
                                    </div>

                                    <FormInput
                                        label="Email Address"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={signupData.email}
                                        onChange={(e) => handleSignupChange('email', e.target.value)}
                                        icon={Mail}
                                        required
                                        error={errors.email}
                                    />

                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-900">Password</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Lock className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Create a password"
                                                value={signupData.password}
                                                onChange={(e) => handleSignupChange('password', e.target.value)}
                                                className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 ${errors.password ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                                ) : (
                                                    <Eye className="h-5 w-5 text-gray-400" />
                                                )}
                                            </button>
                                        </div>
                                        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-gray-900">Confirm Password</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Lock className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type={showConfirmPassword ? "text" : "password"}
                                                placeholder="Confirm your password"
                                                value={signupData.confirmPassword}
                                                onChange={(e) => handleSignupChange('confirmPassword', e.target.value)}
                                                className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                                                    }`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                                            >
                                                {showConfirmPassword ? (
                                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                                ) : (
                                                    <Eye className="h-5 w-5 text-gray-400" />
                                                )}
                                            </button>
                                        </div>
                                        {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center">
                                            <input
                                                id="agree-terms"
                                                type="checkbox"
                                                checked={signupData.agreeToTerms}
                                                onChange={(e) => handleSignupChange('agreeToTerms', e.target.checked)}
                                                className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="agree-terms" className="ml-2 text-sm text-gray-600">
                                                I agree to the <a href="#" className="text-rose-600 hover:text-rose-500">Terms of Service</a> and{' '}
                                                <a href="#" className="text-rose-600 hover:text-rose-500">Privacy Policy</a>
                                            </label>
                                        </div>
                                        {errors.agreeToTerms && <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>}

                                        <div className="flex items-center">
                                            <input
                                                id="subscribe-newsletter"
                                                type="checkbox"
                                                checked={signupData.subscribeNewsletter}
                                                onChange={(e) => handleSignupChange('subscribeNewsletter', e.target.checked)}
                                                className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="subscribe-newsletter" className="ml-2 text-sm text-gray-600">
                                                Subscribe to our newsletter for exclusive offers and fragrance tips
                                            </label>
                                        </div>
                                    </div>
                                </>
                            )}

                            <Button
                                onClick={handleSubmit}
                                size="lg"
                                className="w-full"
                                icon={isLogin ? User : UserPlus}
                            >
                                {isLogin ? 'Sign In' : 'Create Account'}
                            </Button>
                        </div>

                        {isLogin && (
                            <div className="mt-8 text-center">
                                <p className="text-gray-600">
                                    Don't have an account?{' '}
                                    <button
                                        onClick={() => setIsLogin(false)}
                                        className="text-rose-600 hover:text-rose-500 font-semibold"
                                    >
                                        Sign up here
                                    </button>
                                </p>
                            </div>
                        )}
                    </Card>

                    {/* Side Information */}
                    <div className="space-y-8">
                        <Card className="p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Create an Account?</h3>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center">
                                            <span className="text-white text-sm font-bold">1</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Faster Checkout</h4>
                                        <p className="text-sm text-gray-600">Save your preferences and shipping details for quicker purchases</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center">
                                            <span className="text-white text-sm font-bold">2</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Order History</h4>
                                        <p className="text-sm text-gray-600">Track your orders and easily reorder your favorite fragrances</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center">
                                            <span className="text-white text-sm font-bold">3</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Exclusive Offers</h4>
                                        <p className="text-sm text-gray-600">Receive member-only discounts and early access to new collections</p>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-8 bg-gradient-to-br from-rose-600 to-pink-600 text-white">
                            <h3 className="text-2xl font-bold mb-4">Customer Support</h3>
                            <p className="mb-6 opacity-90">
                                Having trouble with your account? Our customer service team is here to help you 24/7.
                            </p>
                            <Button variant="secondary" className="bg-white text-rose-600 hover:bg-gray-50">
                                Contact Support
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;