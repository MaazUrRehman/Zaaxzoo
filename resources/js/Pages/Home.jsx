import Footer from '@/Components/Footer';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ProductSectionLight from '@/Components/ProductComponentLight';
import { Head, Link } from '@inertiajs/react';
import React from 'react';
import HeroSection from '@/Components/HeroSection';

export default function Home({ products, categories }) {
    return (
        <>
            <AuthenticatedLayout>
                <Head title="Products - All Brands" />

                <HeroSection />

                <ProductSectionLight products={products} categories={categories} />

            </AuthenticatedLayout>

            <Footer />
        </>
    );
}