export const getProductUrl = (product) => {
    if (!product) return '#';
    
    // Manufacturer name (brand_name)
    const manufacturer = product.brand_name?.toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '') || 'unknown';
    
    // Part number (pn)
    const pn = product.pn?.toString()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '') || 'unknown';
    
    // Description (product_name)
    const description = product.product_name?.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'product';
    
    return `/${manufacturer}/${pn}/${description}`;
};

// Optional: Function to decode URL parameters back to original
export const decodeUrlParams = (manufacturer, pn, description) => {
    return {
        brand_name: manufacturer.replace(/-/g, ' '),
        pn: pn,
        product_name: description.replace(/-/g, ' ')
    };
};