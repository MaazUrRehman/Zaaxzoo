import QualityControlComponent from '@/Components/QualityControlComponent';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Footer from '@/Components/Footer';
export default function QualityControl() {
    return (
        <>
        <AuthenticatedLayout>
            
            <QualityControlComponent />
        
        </AuthenticatedLayout>
        <Footer />
        </>
    );
}
