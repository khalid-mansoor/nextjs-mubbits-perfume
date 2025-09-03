"use client";
import { categories, faqData } from "@/data";
import Link from "next/link";
import { useState } from "react";
import {
    FiChevronDown,
    FiChevronUp,
    FiMessageCircle,
    FiSearch
} from "react-icons/fi";
const page = () => {
    const [activeTab, setActiveTab] = useState("general");
    const [expandedQuestion, setExpandedQuestion] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const toggleQuestion = (questionId) => {
        setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
    };
    const filteredQuestions =
        faqData[activeTab]?.filter(
            (faq) =>
                faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];
    return (
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
            {/* Header Section */}
            <section className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Frequently Asked{" "}
                            <span className="text-pink-600 relative">
                                Questions
                            </span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                            Find answers to the most common questions about our products,
                            services, and support. Can't find what you're looking for? Our
                            team is here to help.
                        </p>
                        {/* Search Bar */}
                        <div className="max-w-md mx-auto relative">
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search FAQ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </section>
            {/* FAQ Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Category Tabs */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6">
                                Categories
                            </h3>
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setActiveTab(category.id)}
                                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${activeTab === category.id
                                            ? "bg-blue-50 text-pink-600 border-l-4 border-pink-600"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            {category.icon}
                                            <span className="font-normal text-md">{category.name}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                            {/* Contact Support */}
                            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                                <div className="text-center">
                                    <FiMessageCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                                    <h4 className="font-semibold text-gray-900 mb-2">
                                        Still need help?
                                    </h4>
                                    <p className="text-sm text-gray-600 mb-3">
                                        Can't find the answer you're looking for?
                                    </p>
                                    <Link href={'/contact-us'} className="bg-pink-600 hover:bg-pink-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors duration-200">
                                        Contact Support
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Questions & Answers */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            {/* Category Header */}
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-100">
                                <div className="flex items-center space-x-3">
                                    {categories.find((cat) => cat.id === activeTab)?.icon}
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-900">
                                            {categories.find((cat) => cat.id === activeTab)?.name}{" "}
                                            Questions
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            {filteredQuestions.length} questions found
                                            {searchTerm && ` for "${searchTerm}"`}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            {/* Questions List */}
                            <div className="divide-y divide-gray-100">
                                {filteredQuestions.length > 0 ? (
                                    filteredQuestions.map((faq, index) => (
                                        <div key={faq.id} className="p-6">
                                            <button
                                                onClick={() => toggleQuestion(faq.id)}
                                                className="w-full flex items-center justify-between text-left group"
                                            >
                                                <h3 className="text-md font-medium text-gray-900 group-hover:text-pink-600 transition-colors duration-200 pr-4">
                                                    {faq.question}
                                                </h3>
                                                <div className="flex-shrink-0">
                                                    {expandedQuestion === faq.id ? (
                                                        <FiChevronUp className="w-5 h-5 text-gray-500 group-hover:text-pink-600 transition-colors duration-200" />
                                                    ) : (
                                                        <FiChevronDown className="w-5 h-5 text-gray-500 group-hover:text-pink-600 transition-colors duration-200" />
                                                    )}
                                                </div>
                                            </button>
                                            {expandedQuestion === faq.id && (
                                                <div className="mt-4 pt-4 border-t border-gray-100">
                                                    <p className="text-gray-600 leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-12 text-center">
                                        <FiSearch className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                                            No questions found
                                        </h3>
                                        <p className="text-gray-600">
                                            Try adjusting your search terms or browse different
                                            categories.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default page;
