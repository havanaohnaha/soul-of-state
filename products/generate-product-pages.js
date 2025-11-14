const fs = require('fs');
const path = require('path');
const andhraProducts = require('./andhra-products-data.js');

// Read the template
const templatePath = path.join(__dirname, 'product-template.html');
const template = fs.readFileSync(templatePath, 'utf8');

// Function to replace placeholders in template
function generateProductPage(productId, productData) {
    let pageContent = template
        .replace(/{{PRODUCT_NAME}}/g, productData.name)
        .replace(/{{PRICE}}/g, productData.price)
        .replace(/{{PRODUCT_DESCRIPTION}}/g, productData.description)
        .replace(/{{ARTISAN_NAME}}/g, productData.artisan.name)
        .replace(/{{ARTISAN_EXPERIENCE}}/g, productData.artisan.experience)
        .replace(/{{ARTISAN_LOCATION}}/g, productData.artisan.location)
        .replace(/{{PRODUCT_ID}}/g, productId)
        .replace(/{{MAIN_IMAGE_URL}}/g, productData.images.main)
        .replace(/{{THUMBNAIL_1}}/g, productData.images.thumbnails[0])
        .replace(/{{THUMBNAIL_2}}/g, productData.images.thumbnails[1])
        .replace(/{{THUMBNAIL_3}}/g, productData.images.thumbnails[2])
        .replace(/{{THUMBNAIL_4}}/g, productData.images.thumbnails[3])
        .replace(/{{HISTORICAL_SIGNIFICANCE}}/g, productData.historicalSignificance.text)
        .replace(/{{HISTORICAL_IMAGE}}/g, productData.historicalSignificance.image);

    // Write the generated page to a file
    const outputPath = path.join(__dirname, `${productId}.html`);
    fs.writeFileSync(outputPath, pageContent, 'utf8');
    console.log(`Generated ${productId}.html`);
}

// Generate pages for all products
Object.entries(andhraProducts).forEach(([productId, productData]) => {
    generateProductPage(productId, productData);
});

console.log('All product pages have been generated!'); 