import React from 'react';
import { ArrowLeft, Shield, Eye, Database, Cookie, Lock, Users, Globe, Mail } from 'lucide-react';
const page = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <div className="flex items-center  text-pink-600 mb-6">
                        <Shield className="w-8 h-8 mr-3" />
                        <h1 className="text-3xl md:text-3xl font-bold">Privacy Policy</h1>
                    </div>
                    {/* Introduction */}
                    <section className="mb-12">
                        <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border border-pink-200">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Our Commitment to Your Privacy</h2>
                            <p className="text-gray-700">
                                At Mubbits Perfume, we are committed to protecting your privacy and ensuring the security of your personal information.
                                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website
                                or make purchases from us.
                            </p>
                        </div>
                    </section>
                    {/* Section 1: Information We Collect */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-blue-100 p-3 rounded-full mr-4">
                                <Database className="w-6 h-6 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">1. Information We Collect</h2>
                        </div>
                        <div className="text-gray-700 space-y-6 pl-16">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
                                <p className="mb-2">We collect information you provide directly to us, such as:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>Name, email address, and phone number</li>
                                    <li>Billing and shipping addresses</li>
                                    <li>Payment information (processed securely by third parties)</li>
                                    <li>Account preferences and communication settings</li>
                                    <li>Reviews, comments, and other content you submit</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Automatically Collected Information</h3>
                                <p className="mb-2">When you use our website, we automatically collect:</p>
                                <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>IP address and device information</li>
                                    <li>Browser type and operating system</li>
                                    <li>Pages visited and time spent on our site</li>
                                    <li>Referring websites and search terms</li>
                                    <li>Purchase history and browsing behavior</li>
                                </ul>
                            </div>
                        </div>
                    </section>
                    {/* Section 2: How We Use Your Information */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-green-100 p-3 rounded-full mr-4">
                                <Eye className="w-6 h-6 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">2. How We Use Your Information</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>We use your information to:</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold mb-2">Order Processing</h4>
                                    <p className="text-sm">Process and fulfill your orders, handle payments, and provide customer support</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold mb-2">Communication</h4>
                                    <p className="text-sm">Send order updates, promotional emails, and respond to your inquiries</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold mb-2">Personalization</h4>
                                    <p className="text-sm">Customize your shopping experience and recommend products you might like</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold mb-2">Analytics</h4>
                                    <p className="text-sm">Analyze website usage to improve our services and user experience</p>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Section 3: Information Sharing */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-purple-100 p-3 rounded-full mr-4">
                                <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">3. Information Sharing</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>We do not sell or rent your personal information to third parties. We may share your information with:</p>
                            <div className="space-y-3">
                                <div className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                                    <div>
                                        <p className="font-semibold">Service Providers</p>
                                        <p className="text-sm">Payment processors, shipping companies, and email service providers</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                                    <div>
                                        <p className="font-semibold">Legal Requirements</p>
                                        <p className="text-sm">When required by law or to protect our rights and safety</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                                    <div>
                                        <p className="font-semibold">Business Transfers</p>
                                        <p className="text-sm">In connection with mergers, acquisitions, or asset sales</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Section 4: Cookies and Tracking */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-orange-100 p-3 rounded-full mr-4">
                                <Cookie className="w-6 h-6 text-orange-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">4. Cookies and Tracking Technologies</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                We use cookies and similar technologies to enhance your browsing experience, analyze site traffic,
                                and personalize content. Cookies are small files stored on your device.
                            </p>
                            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                                <h4 className="font-semibold text-amber-800 mb-2">Types of Cookies We Use:</h4>
                                <ul className="text-sm space-y-1">
                                    <li><strong>Essential cookies:</strong> Required for basic site functionality</li>
                                    <li><strong>Analytics cookies:</strong> Help us understand how visitors use our site</li>
                                    <li><strong>Marketing cookies:</strong> Used to deliver relevant advertisements</li>
                                    <li><strong>Preference cookies:</strong> Remember your settings and preferences</li>
                                </ul>
                            </div>
                            <p>
                                You can control cookies through your browser settings, but disabling certain cookies may affect site functionality.
                            </p>
                        </div>
                    </section>
                    {/* Section 5: Data Security */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-red-100 p-3 rounded-full mr-4">
                                <Lock className="w-6 h-6 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">5. Data Security</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                We implement appropriate technical and organizational security measures to protect your personal information
                                against unauthorized access, alteration, disclosure, or destruction.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-red-50 p-4 rounded-lg text-center">
                                    <Lock className="w-8 h-8 text-red-600 mx-auto mb-2" />
                                    <h4 className="font-semibold">Encryption</h4>
                                    <p className="text-sm">SSL encryption for data transmission</p>
                                </div>
                                <div className="bg-red-50 p-4 rounded-lg text-center">
                                    <Shield className="w-8 h-8 text-red-600 mx-auto mb-2" />
                                    <h4 className="font-semibold">Secure Storage</h4>
                                    <p className="text-sm">Protected servers and databases</p>
                                </div>
                                <div className="bg-red-50 p-4 rounded-lg text-center">
                                    <Eye className="w-8 h-8 text-red-600 mx-auto mb-2" />
                                    <h4 className="font-semibold">Access Control</h4>
                                    <p className="text-sm">Limited employee access to data</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600">
                                While we strive to protect your information, no method of transmission over the internet is 100% secure.
                                We cannot guarantee absolute security.
                            </p>
                        </div>
                    </section>
                    {/* Section 6: Your Rights */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-indigo-100 p-3 rounded-full mr-4">
                                <Users className="w-6 h-6 text-indigo-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">6. Your Privacy Rights</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>You have the right to:</p>
                            <div className="space-y-3">
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                        <Eye className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Access</p>
                                        <p className="text-sm">Request a copy of your personal data we hold</p>
                                    </div>
                                </div>
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                        <Database className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Rectification</p>
                                        <p className="text-sm">Correct inaccurate or incomplete information</p>
                                    </div>
                                </div>
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                        <ArrowLeft className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Deletion</p>
                                        <p className="text-sm">Request deletion of your personal data</p>
                                    </div>
                                </div>
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                        <Mail className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Opt-out</p>
                                        <p className="text-sm">Unsubscribe from marketing communications</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
export default page;