import Footer from '@/Components/Footer';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import React from 'react';
import FactoryTourComponent from '@/Components/FactoryTourComponent';

export default function FactoryTour() {
    return (
        <>
            <AuthenticatedLayout>

                <FactoryTourComponent />
                
            </AuthenticatedLayout>
            <Footer />
        </>
    );
}
