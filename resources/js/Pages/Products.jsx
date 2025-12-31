import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Footer from '@/Components/Footer';
import React from 'react';
import ProductSectionLight from '@/Components/ProductComponentLight';

export default function Products({ products, categories, searchQuery = '' }) {
    return (
        <>
            <AuthenticatedLayout>


                <ProductSectionLight 
                    products={products} 
                    categories={categories} 
                    initialSearchQuery={searchQuery} 
                />


            </AuthenticatedLayout>
            <Footer />
        </>
    );
}
