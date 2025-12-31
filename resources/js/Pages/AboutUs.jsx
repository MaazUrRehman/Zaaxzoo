import Footer from '@/Components/Footer';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import CompanyInfoSection from '@/Components/CompanyInfoSection';
import AboutHero from '@/Components/HeroSectionAbout';
import AboutUsDetails from '@/Components/AboutUsDetails';

export default function About({ products = [], categories = [] }) {

    return (
        <>
            <AuthenticatedLayout>
                
                <AboutHero />

                <CompanyInfoSection />

                <AboutUsDetails  products={products} categories={categories}/>

            </AuthenticatedLayout>

            <Footer />
        </>
    );
}