import Footer from '@/Components/Footer';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import React, { useState } from 'react';


export default function RequestQuoteForProduct({ product }) {
    const { data, setData, post, processing, errors,recentlySuccessful, reset } = useForm({
    fromEmail: '',
    subject: '',
    message: '',
    telephone: '',

    productName: product?.product_name ?? '',
    brandName: product?.brand_name ?? '',
    modelNo: product?.model_number ?? '',
    PN: product?.pn ?? '',
    origin: product?.place_of_origin ?? '',
    moq: product?.moq ?? '',
});

    const submit = (e) => {
    e.preventDefault();
    post(route('sendProductRequestQuote'), {
        preserveScroll: true,
        onSuccess: () => {
            reset();
        }
    });

};

  

    // Debug: Check if product data is available
    console.log('Product data:', product);

    return (
        <AuthenticatedLayout>
            <Head title="Request Quote" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8">
                <div className="max-w-[80%] mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Request a Quote
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Get in touch with our supplier team for personalized pricing and product information
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
                        {/* Product Details Section */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden sticky top-8">
                                {/* Product Header */}
                                <div className="bg-gradient-to-r from-[#6366F1] to-blue-500 px-6 py-4">
                                    <h2 className="text-xl font-bold text-white text-center">
                                        Product Details
                                    </h2>
                                </div>

                                {/* Product Content */}
                                <div className="p-6">
                                    {/* Product Information */}
                                    <div className="space-y-4">
                                        {/* Product Name */}
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                                {product?.product_name || 'Product Name Not Available'}
                                            </h3>
                                        </div>

                                        {/* Product Labels */}
                                        <div className="space-y-3">
                                            {/* Brand Name */}
                                            {product?.brand_name && (
                                                <div className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                                    <span className="text-sm font-semibold text-gray-700">Brand:</span>
                                                    <span className="text-sm font-bold text-[#6366F1] bg-white px-2 py-1 rounded-full border border-blue-300">
                                                        {product.brand_name}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Part Number */}
                                            {product?.pn && (
                                                <div className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                                    <span className="text-sm font-semibold text-gray-700">Part Number:</span>
                                                    <span className="text-sm font-bold text-[#6366F1] bg-white px-2 py-1 rounded-full border border-blue-300">
                                                        {product.pn}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Model Number */}
                                            {product?.model_number && (
                                                <div className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                                    <span className="text-sm font-semibold text-gray-700">Model:</span>
                                                    <span className="text-sm font-bold text-[#6366F1] bg-white px-2 py-1 rounded-full border border-blue-300">
                                                        {product.model_number}
                                                    </span>
                                                </div>
                                            )}

                                            {/* origin */}
                                            {product?.place_of_origin && (
                                                <div className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                                    <span className="text-sm font-semibold text-gray-700">Origin:</span>
                                                    <span className="text-sm font-bold text-[#6366F1] bg-white px-2 py-1 rounded-full border border-blue-300">
                                                        {product.place_of_origin}
                                                    </span>
                                                </div>
                                            )}

                                            {/* MOQ */}
                                            {product?.moq && (
                                                <div className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                                    <span className="text-sm font-semibold text-gray-700">MOQ:</span>
                                                    <span className="text-sm font-bold text-[#6366F1] bg-white px-2 py-1 rounded-full border border-blue-300">
                                                        {product.moq}
                                                    </span>
                                                </div>
                                            )}

                                            

                                            {/* Show message if no product data */}
                                            {!product && (
                                                <div className="text-center py-4">
                                                    <p className="text-gray-500 text-sm">
                                                        Product information not available
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form Section */}
                        <div className="lg:col-span-7">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                                {/* Contact Header */}
                                <div className="bg-[#6366F1] px-8 py-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-2">
                                                Contact Supplier
                                            </h2>
                                            <p className="text-white">
                                                Zaaxzoo Co., Limited
                                            </p>
                                        </div>
                                        <div className="bg-white rounded-full p-3">
                                            <svg className="w-8 h-8 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Form Section */}
                                <form onSubmit={submit} className="p-8 space-y-8">
                                    {/* From Email */}
                                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                                        <label className="lg:w-48 text-left lg:text-right pt-2 font-semibold text-gray-700 flex-shrink-0">
                                            From Email *
                                        </label>
                                        <div className="flex-1">
                                            <input
                                                type="email"
                                                value={data.fromEmail}
                                                onChange={e => setData('fromEmail', e.target.value)}
                                                placeholder="Enter your Email ID"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                            />
                                            {errors.fromEmail && (
                                                <p className="text-red-500 text-sm mt-1">{errors.fromEmail}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                                        <label className="lg:w-48 text-left lg:text-right pt-2 font-semibold text-gray-700 flex-shrink-0">
                                            Subject *
                                        </label>
                                        <div className="flex-1">
                                            <input
                                                type="text"
                                                value={data.subject}
                                                onChange={e => setData('subject', e.target.value)}
                                                placeholder="Can you provide me a quote"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                            />
                                            {errors.subject && (
                                                <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                                        <label className="lg:w-48 text-left lg:text-right pt-2 font-semibold text-gray-700 flex-shrink-0">
                                            Message *
                                        </label>
                                        <div className="flex-1">
                                            <textarea
                                                rows={8}
                                                value={data.message}
                                                onChange={e => setData('message', e.target.value)}
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-vertical"
                                                placeholder="For the best results, we recommend including the following details:
                                                - Self introduction
                                                - Required specifications
                                                - Inquire about price/MOQ"
                                            />
                                            {errors.message && (
                                                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                                            )}
                                            <div className="mt-2 text-sm text-gray-500">
                                                <p>💡 <strong>Pro tip:</strong> Include detailed specifications for faster response</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Telephone */}
                                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                                        <label className="lg:w-48 text-left lg:text-right pt-2 font-semibold text-gray-700 flex-shrink-0">
                                            Telephone
                                        </label>
                                        <div className="flex-1">
                                            <input
                                                type="text"
                                                value={data.telephone}
                                                onChange={e => setData('telephone', e.target.value)}
                                                placeholder="Area - Local Number - Ext"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                            />
                                        </div>
                                    </div>

                                   
                                    {/* Submit Button */}
                                    <div className="flex justify-center pt-6">
                                        <button 
                                            type="submit"
                                            disabled={processing}
                                            className="bg-[#6366F1] text-white font-semibold px-12 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {processing ? (
                                                <span className="flex items-center gap-2">
                                                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Sending...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                    </svg>
                                                    Send Message
                                                </span>
                                            )}
                                        </button>
                                    </div>

                                    {/* Success Message */}
                                    {recentlySuccessful && (
                                        <div className="flex justify-center">
                                            <div className="bg-green-50 border border-green-200 rounded-lg px-6 py-4 text-green-700 flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                Message sent successfully!
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <Footer />
        </AuthenticatedLayout>
    );
}