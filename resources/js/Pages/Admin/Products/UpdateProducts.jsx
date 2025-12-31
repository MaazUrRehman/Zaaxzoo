import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import Snackbar from '@/Components/Snackbar';
import React, { useEffect, useState } from 'react';

export default function ProductsEdit({ product, categories }) {
    // Initialize form data with product values
    const { data, setData, processing, errors } = useForm({
        product_name: product?.product_name || '',
        price: product?.price || '',
        moq: product?.moq || '',
        place_of_origin: product?.place_of_origin || '',
        brand_name: product?.brand_name || '',
        certification: product?.certification || '',
        model_number: product?.model_number || '',
        packaging_details: product?.packaging_details || '',
        description: product?.description || '',
        delivery_time: product?.delivery_time || '',
        payment_terms: product?.payment_terms || '',
        supply_ability: product?.supply_ability || '',
        pn: product?.pn || '',
    });

    const [snackbar, setSnackbar] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    const [existingImages, setExistingImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [removedImages, setRemovedImages] = useState([]);

    useEffect(() => {
        if (product) {
            let parsedImages = [];
            try {
                parsedImages = typeof product.images === 'string'
                    ? JSON.parse(product.images)
                    : (product.images || []);
            } catch (e) {
                console.error('Error parsing images:', e);
                parsedImages = [];
            }

            setExistingImages(parsedImages);

            setData({
                product_name: product.product_name || '',
                price: product.price || '',
                moq: product.moq || '',
                place_of_origin: product.place_of_origin || '',
                brand_name: product.brand_name || '',
                certification: product.certification || '',
                model_number: product.model_number || '',
                packaging_details: product.packaging_details || '',
                description: product.description || '',
                delivery_time: product.delivery_time || '',
                payment_terms: product.payment_terms || '',
                supply_ability: product.supply_ability || '',
                pn: product.pn || '',
            });
        }
    }, [product]);

    useEffect(() => {
        return () => {
            imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
        };
    }, [imagePreviews]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setNewImages(prev => [...prev, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setImagePreviews(prev => [...prev, ...newPreviews]);
        }
        // Clear the file input so the same file can be selected again
        e.target.value = '';
    };

    const removeNewImage = (index) => {
        const updatedNewImages = [...newImages];
        const updatedPreviews = [...imagePreviews];

        URL.revokeObjectURL(updatedPreviews[index]);
        updatedNewImages.splice(index, 1);
        updatedPreviews.splice(index, 1);

        setNewImages(updatedNewImages);
        setImagePreviews(updatedPreviews);
    };

    const removeExistingImage = (index) => {
        const imageToRemove = existingImages[index];
        
        // Add to removed images array
        setRemovedImages(prev => [...prev, imageToRemove]);
        
        // Remove from existing images
        const updated = existingImages.filter((_, i) => i !== index);
        setExistingImages(updated);
    };

    const restoreExistingImage = (image) => {
        // Remove from removed images
        setRemovedImages(prev => prev.filter(img => img !== image));
        
        // Add back to existing images if not already present
        if (!existingImages.includes(image)) {
            setExistingImages(prev => [...prev, image]);
        }
    };

    const getImagePath = (image) => {
        if (typeof image !== 'string') return '';

        if (image.startsWith('blob:')) {
            return image;
        }

        if (image.startsWith('http') || image.startsWith('/')) {
            return image;
        }

        return `/assets/products/${image}`;
    };

    const submit = (e) => {
        e.preventDefault();

        const formData = new FormData();

        // Add all form fields
        Object.entries(data).forEach(([key, value]) => {
            formData.append(key, value);
        });

        formData.append('_method', 'put');

        // Send kept existing images (all existing images minus removed ones)
        const keptImages = existingImages.filter(img => !removedImages.includes(img));
        formData.append('existing_images', JSON.stringify(keptImages));

        // Send removed images if needed
        if (removedImages.length > 0) {
            formData.append('removed_images', JSON.stringify(removedImages));
        }

        // Add new images
        newImages.forEach((file, i) => {
            formData.append(`new_images[${i}]`, file);
        });

        // Debug log
        console.log('Submitting form with:', {
            keptImages,
            removedImages,
            newImages: newImages.length
        });

        router.post(route('products.update', product.id), formData, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setSnackbar({
                    show: true,
                    message: 'Product updated successfully!',
                    type: 'success'
                });
                // Reset image states after successful update
                setNewImages([]);
                setImagePreviews([]);
                setRemovedImages([]);
            },
            onError: (errors) => {
                console.error('Update errors:', errors);
                setSnackbar({
                    show: true,
                    message: 'Error updating product! Please check the form.',
                    type: 'error'
                });
            }
        });
    };

    const handleSnackbarClose = () =>
        setSnackbar(prev => ({ ...prev, show: false }));

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            <AuthenticatedLayout>
                <Head title="Edit Product" />

                <Snackbar
                    message={snackbar.message}
                    type={snackbar.type}
                    isVisible={snackbar.show}
                    onClose={handleSnackbarClose}
                    duration={3000}
                />

                {/* Breadcrumb */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 text-sm py-4 px-6">
                    <div className="max-w-7xl mx-auto flex items-center space-x-2">
                        <Link href="/" className="hover:text-white transition duration-300">Home</Link>
                        <span>/</span>
                        <Link href={route('products.index')} className="hover:text-white transition duration-300">Products</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Edit Product</span>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Edit <span className="text-[#6366F1]">Product</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Update the product details and information
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="w-full max-w-4xl">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                {/* Form Header */}
                                <div className="px-8 py-6 bg-gradient-to-r from-gray-800 via-gray-900 to-black border-b border-gray-200">
                                    <h2 className="text-2xl font-bold text-white">
                                        Editing: {product?.product_name}
                                    </h2>
                                    <p className="text-gray-300 text-sm mt-2">Update the product information below</p>
                                </div>

                                {/* Form Body */}
                                <form onSubmit={submit} className="p-8 bg-white" encType="multipart/form-data">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Product Name */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="product_name" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Product Name <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="product_name"
                                                name="product_name"
                                                value={data.product_name}
                                                onChange={(e) => setData('product_name', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Enter product name"
                                                required
                                            />
                                            {errors.product_name && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.product_name}</p>
                                            )}
                                        </div>

                                        {/* Price */}
                                        <div>
                                            <label htmlFor="price" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Price ($) <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                id="price"
                                                name="price"
                                                value={data.price}
                                                onChange={(e) => setData('price', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="0.00"
                                                required
                                            />
                                            {errors.price && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.price}</p>
                                            )}
                                        </div>

                                        {/* MOQ */}
                                        <div>
                                            <label htmlFor="moq" className="block text-gray-800 text-lg font-semibold mb-3">
                                                MOQ <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                id="moq"
                                                name="moq"
                                                value={data.moq}
                                                onChange={(e) => setData('moq', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Minimum order quantity"
                                                required
                                            />
                                            {errors.moq && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.moq}</p>
                                            )}
                                        </div>

                                        {/* Brand Name Dropdown */}
                                        <div>
                                            <label htmlFor="brand_name" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Brand Name <span className="text-red-600">*</span>
                                            </label>
                                            <select
                                                id="brand_name"
                                                name="brand_name"
                                                value={data.brand_name}
                                                onChange={(e) => setData('brand_name', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                required
                                            >
                                                <option value="">Select Brand</option>
                                                {categories && categories.map((category) => (
                                                    <option
                                                        key={category.id}
                                                        value={category.title}
                                                    >
                                                        {category.title}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.brand_name && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.brand_name}</p>
                                            )}
                                        </div>

                                        {/* Place of Origin */}
                                        <div>
                                            <label htmlFor="place_of_origin" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Place of Origin <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="place_of_origin"
                                                name="place_of_origin"
                                                value={data.place_of_origin}
                                                onChange={(e) => setData('place_of_origin', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Country of origin"
                                                required
                                            />
                                            {errors.place_of_origin && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.place_of_origin}</p>
                                            )}
                                        </div>

                                        {/* Model Number */}
                                        <div>
                                            <label htmlFor="model_number" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Model Number <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="model_number"
                                                name="model_number"
                                                value={data.model_number}
                                                onChange={(e) => setData('model_number', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Model number"
                                                required
                                            />
                                            {errors.model_number && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.model_number}</p>
                                            )}
                                        </div>

                                        {/* Part Number (PN) */}
                                        <div>
                                            <label htmlFor="pn" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Part Number (PN) <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="pn"
                                                name="pn"
                                                value={data.pn}
                                                onChange={(e) => setData('pn', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Part number"
                                                required
                                            />
                                            {errors.pn && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.pn}</p>
                                            )}
                                        </div>

                                        {/* Certification */}
                                        <div>
                                            <label htmlFor="certification" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Condition
                                            </label>
                                            <input
                                                type="text"
                                                id="certification"
                                                name="certification"
                                                value={data.certification}
                                                onChange={(e) => setData('certification', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. ISO 9001, CE"
                                            />
                                            {errors.certification && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.certification}</p>
                                            )}
                                        </div>

                                        {/* Delivery Time */}
                                        <div>
                                            <label htmlFor="delivery_time" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Delivery Time <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="delivery_time"
                                                name="delivery_time"
                                                value={data.delivery_time}
                                                onChange={(e) => setData('delivery_time', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. 15-30 days"
                                                required
                                            />
                                            {errors.delivery_time && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.delivery_time}</p>
                                            )}
                                        </div>

                                        {/* Payment Terms */}
                                        <div>
                                            <label htmlFor="payment_terms" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Payment Terms <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="payment_terms"
                                                name="payment_terms"
                                                value={data.payment_terms}
                                                onChange={(e) => setData('payment_terms', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. T/T, L/C"
                                                required
                                            />
                                            {errors.payment_terms && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.payment_terms}</p>
                                            )}
                                        </div>

                                        {/* Supply Ability */}
                                        <div>
                                            <label htmlFor="supply_ability" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Supply Ability <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="supply_ability"
                                                name="supply_ability"
                                                value={data.supply_ability}
                                                onChange={(e) => setData('supply_ability', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. 10000 units/month"
                                                required
                                            />
                                            {errors.supply_ability && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.supply_ability}</p>
                                            )}
                                        </div>

                                        {/* Image Management */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="images" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Product Images
                                            </label>

                                            {/* Removed Images (if any) */}
                                            {removedImages.length > 0 && (
                                                <div className="mb-6 p-4 bg-red-50 rounded-xl border border-red-200">
                                                    <p className="text-sm text-red-700 mb-3 font-medium">
                                                        Images marked for removal (click ↻ to restore):
                                                    </p>
                                                    <div className="flex flex-wrap gap-4">
                                                        {removedImages.map((image, index) => (
                                                            <div key={`removed-${index}`} className="relative opacity-70">
                                                                <img
                                                                    src={getImagePath(image)}
                                                                    alt={`Removed ${index + 1}`}
                                                                    className="w-20 h-20 object-cover rounded-lg border border-red-300"
                                                                    onError={(e) => {
                                                                        e.target.src = '/assets/images/placeholder.jpg';
                                                                    }}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => restoreExistingImage(image)}
                                                                    className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-green-600 transition-colors shadow-lg"
                                                                    title="Restore image"
                                                                >
                                                                    ↻
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Existing Images */}
                                            {existingImages.length > 0 && (
                                                <div className="mb-6">
                                                    <p className="text-sm text-gray-600 mb-3 font-medium">Current images (click × to remove):</p>
                                                    <div className="flex flex-wrap gap-4">
                                                        {existingImages.map((image, index) => (
                                                            <div key={index} className="relative">
                                                                <img
                                                                    src={getImagePath(image)}
                                                                    alt={`Product ${index + 1}`}
                                                                    className="w-24 h-24 object-cover rounded-xl border border-gray-200 shadow-sm"
                                                                    onError={(e) => {
                                                                        e.target.src = '/assets/images/placeholder.jpg';
                                                                        console.error('Failed to load image:', image);
                                                                    }}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeExistingImage(index)}
                                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                                                                >
                                                                    ×
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Add New Images */}
                                            <div className="mb-4">
                                                <input
                                                    type="file"
                                                    id="images"
                                                    name="images"
                                                    multiple
                                                    onChange={handleImageChange}
                                                    className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                    accept="image/*"
                                                />
                                                <p className="text-xs text-gray-500 mt-2">Select new images to add to the product</p>
                                            </div>

                                            {errors.images && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.images}</p>
                                            )}

                                            {/* New Image Previews */}
                                            {imagePreviews.length > 0 && (
                                                <div className="mt-6">
                                                    <p className="text-sm text-gray-600 mb-3 font-medium">New images to be added (click × to remove):</p>
                                                    <div className="flex flex-wrap gap-4">
                                                        {imagePreviews.map((preview, index) => (
                                                            <div key={index} className="relative">
                                                                <img
                                                                    src={preview}
                                                                    alt={`Preview ${index + 1}`}
                                                                    className="w-24 h-24 object-cover rounded-xl border border-gray-200 shadow-sm"
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeNewImage(index)}
                                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                                                                >
                                                                    ×
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Image Summary */}
                                            <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                                                <p className="text-sm text-blue-700 font-medium">
                                                    Image Summary: {existingImages.length} kept, {removedImages.length} removed, {newImages.length} new
                                                </p>
                                            </div>
                                        </div>

                                        {/* Packaging Details */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="packaging_details" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Packaging Details
                                            </label>
                                            <textarea
                                                id="packaging_details"
                                                name="packaging_details"
                                                rows="3"
                                                value={data.packaging_details}
                                                onChange={(e) => setData('packaging_details', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm resize-vertical"
                                                placeholder="Describe packaging details..."
                                            ></textarea>
                                            {errors.packaging_details && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.packaging_details}</p>
                                            )}
                                        </div>

                                        {/* Description */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="description" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Description
                                            </label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                rows="3"
                                                value={data.description}
                                                onChange={(e) => setData('description', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm resize-vertical"
                                                placeholder="Describe the product..."
                                            ></textarea>
                                            {errors.description && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Form Actions */}
                                    <div className="flex items-center justify-between pt-8 border-t border-gray-200 mt-8">
                                        <Link
                                            href={route('products.index')}
                                            className="px-8 py-3.5 text-gray-700 hover:text-gray-900 rounded-xl text-base font-semibold transition-all duration-300 hover:bg-gray-100 border border-gray-300 shadow-sm hover:shadow-md"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-10 py-3.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-blue-600 hover:shadow-xl"
                                        >
                                            {processing ? (
                                                <span className="flex items-center">
                                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Updating...
                                                </span>
                                            ) : (
                                                <span className="flex items-center">
                                                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Update Product
                                                </span>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>

            <Footer />
        </div>
    );
}