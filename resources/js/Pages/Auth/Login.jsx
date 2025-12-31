import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            

            <div className="min-h-screen  flex items-center justify-center bg-gradient-to-br from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl w-full space-y-8">
                    {/* Header Section */}
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900">
                            Welcome Back
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Sign in to your Zaaxzoo account
                        </p>
                    </div>

                    {/* Status Message */}
                    {status && (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700 text-center">
                            {status}
                        </div>
                    )}

                    {/* Login Form */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                        <form onSubmit={submit} className="space-y-6">
                            {/* Email Field */}
                            <div>
                                <InputLabel 
                                    htmlFor="email" 
                                    value="Email Address" 
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                />

                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all duration-200 bg-gray-50"
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="Enter your email"
                                />

                                <InputError message={errors.email} className="mt-2 text-sm" />
                            </div>

                            {/* Password Field */}
                            <div>
                                <InputLabel 
                                        htmlFor="password" 
                                        value="Password" 
                                        className="block text-sm font-medium text-gray-700"
                                    />
                                    
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all duration-200 bg-gray-50"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Enter your password"
                                />

                                <InputError message={errors.password} className="mt-2 text-sm" />
                            </div>

                            {/* Submit Button */}
                            <div>
                                <PrimaryButton 
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6366F1] transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <div className="flex items-center">
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                            Signing in...
                                        </div>
                                    ) : (
                                        'Sign in to your account'
                                    )}
                                </PrimaryButton>
                            </div>
                        </form>

                        {/* Additional Links */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Don't have an account?{' '}
                                <Link
                                    href={route('register')}
                                    className="font-medium text-[#6366F1] hover:text-blue-600 transition-colors duration-200"
                                >
                                    Get started
                                </Link>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </GuestLayout>
    );
}