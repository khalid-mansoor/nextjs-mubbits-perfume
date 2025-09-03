import React from 'react';
import { ArrowLeft, Shield, Users, CreditCard, Package, AlertTriangle, Scale, Mail } from 'lucide-react';
export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <div className="flex items-center  text-pink-600 mb-6">
                        <Scale className="w-8 h-8 mr-3" />
                        <h1 className="text-3xl md:text-3xl font-bold">Terms Of Services</h1>
                    </div>
                    {/* Section 1: Acceptance of Terms */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-pink-100 p-3 rounded-full mr-4">
                                <Shield className="w-6 h-6 text-pink-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">1. Acceptance of Terms</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                By accessing and using the Mubbits Perfume website and services, you accept and agree to be bound by the terms and provision of this agreement.
                            </p>
                            <p>
                                If you do not agree to abide by the above, please do not use this service. These terms apply to all visitors, users, and others who access or use the service.
                            </p>
                        </div>
                    </section>
                    {/* Section 2: User Accounts */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-purple-100 p-3 rounded-full mr-4">
                                <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">2. User Accounts</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                When you create an account with us, you must provide information that is accurate, complete, and current at all times.
                            </p>
                            <p>
                                You are responsible for safeguarding the password and for maintaining the confidentiality of your account. You agree not to disclose your password to any third party.
                            </p>
                            <p>
                                You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
                            </p>
                        </div>
                    </section>
                    {/* Section 3: Orders and Payments */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-green-100 p-3 rounded-full mr-4">
                                <CreditCard className="w-6 h-6 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">3. Orders and Payments</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                All orders are subject to availability and confirmation of the order price. We reserve the right to refuse any order you place with us.
                            </p>
                            <p>
                                Payment must be received by us before the dispatch of goods. We accept major credit cards, debit cards, and other payment methods as displayed during checkout.
                            </p>
                            <p>
                                Prices are subject to change without notice. All prices include applicable taxes unless otherwise stated.
                            </p>
                        </div>
                    </section>
                    {/* Section 4: Shipping and Delivery */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-blue-100 p-3 rounded-full mr-4">
                                <Package className="w-6 h-6 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">4. Shipping and Delivery</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                We offer free shipping on orders over $75. Delivery times are estimates and are not guaranteed.
                            </p>
                            <p>
                                Risk of loss and title for items purchased pass to you upon delivery to the carrier. We are not responsible for delays caused by shipping carriers.
                            </p>
                            <p>
                                You must inspect your order upon receipt and notify us within 48 hours of any damage or missing items.
                            </p>
                        </div>
                    </section>
                    {/* Section 5: Returns and Refunds */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-orange-100 p-3 rounded-full mr-4">
                                <ArrowLeft className="w-6 h-6 text-orange-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">5. Returns and Refunds</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                You may return unopened items within 30 days of purchase for a full refund. Items must be in original condition with all packaging.
                            </p>
                            <p>
                                Due to the nature of fragrance products, opened items cannot be returned for hygiene and safety reasons.
                            </p>
                            <p>
                                Refunds will be processed within 5-10 business days after we receive your returned item.
                            </p>
                        </div>
                    </section>
                    {/* Section 6: Prohibited Uses */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-red-100 p-3 rounded-full mr-4">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">6. Prohibited Uses</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                You may not use our service for any illegal or unauthorized purpose, including but not limited to:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Violating any applicable laws or regulations</li>
                                <li>Transmitting viruses or malicious code</li>
                                <li>Attempting to gain unauthorized access to our systems</li>
                                <li>Using the service for fraudulent purposes</li>
                                <li>Harassing or threatening other users</li>
                            </ul>
                        </div>
                    </section>
                    {/* Section 7: Limitation of Liability */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-gray-100 p-3 rounded-full mr-4">
                                <Scale className="w-6 h-6 text-gray-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">7. Limitation of Liability</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                In no case shall Mubbits Perfume be liable for any incidental, special, exemplary, or consequential damages arising out of or in connection with your use of the service.
                            </p>
                            <p>
                                Our total liability to you for any loss or damage shall not exceed the amount paid by you for the specific product or service in question.
                            </p>
                        </div>
                    </section>
                    {/* Section 8: Changes to Terms */}
                    <section className="mb-12">
                        <div className="flex items-center mb-6">
                            <div className="bg-yellow-100 p-3 rounded-full mr-4">
                                <AlertTriangle className="w-6 h-6 text-yellow-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">8. Changes to Terms</h2>
                        </div>
                        <div className="text-gray-700 space-y-4 pl-16">
                            <p>
                                We reserve the right to update or change our Terms of Service at any time. Changes will be effective immediately upon posting on this page.
                            </p>
                            <p>
                                Your continued use of the service after we post any modifications constitutes acceptance of those changes.
                            </p>
                        </div>
                    </section>
                    {/* Contact Section */}
                    <section className="border-t border-gray-200 pt-8">
                        <div className="flex items-center mb-6">
                            <div className="bg-pink-100 p-3 rounded-full mr-4">
                                <Mail className="w-6 h-6 text-pink-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
                        </div>
                        <div className="text-gray-700 pl-16">
                            <p className="mb-4">
                                If you have any questions about these Terms of Service, please contact us:
                            </p>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <p className="font-semibold text-gray-900 mb-2">Mubbits Perfume Customer Support</p>
                                <p>Email: legal@mubbitsperfume.com</p>
                                <p>Phone: 1-800-PERFUME (1-800-737-3863)</p>
                                <p>Address: 123 Fragrance Ave, Scent City, SC 12345</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}