const fs = require('fs');
const path = require('path');

console.log('🔍 BlueLoop PWA - Validation Script\n');

const issues = [];
const warnings = [];
const passes = [];

function checkFileExists(filePath, description) {
  if (fs.existsSync(filePath)) {
    passes.push(`✓ ${description}`);
    return true;
  } else {
    issues.push(`✗ ${description} - File not found: ${filePath}`);
    return false;
  }
}

function checkFileContent(filePath, patterns, description) {
  if (!fs.existsSync(filePath)) {
    issues.push(`✗ ${description} - File not found: ${filePath}`);
    return false;
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  const failed = [];
  
  for (const pattern of patterns) {
    if (!content.includes(pattern)) {
      failed.push(pattern);
    }
  }
  
  if (failed.length === 0) {
    passes.push(`✓ ${description}`);
    return true;
  } else {
    issues.push(`✗ ${description} - Missing: ${failed.join(', ')}`);
    return false;
  }
}

checkFileExists('index.html', 'Home page exists');
checkFileExists('catalogue.html', 'Catalogue page exists');
checkFileExists('product.html', 'Product page exists');
checkFileExists('impact.html', 'Impact page exists');
checkFileExists('support.html', 'Support page exists');
checkFileExists('about.html', 'About page exists');

checkFileExists('css/styles.css', 'Stylesheet exists');
checkFileExists('js/app.js', 'App JavaScript exists');
checkFileExists('js/data.js', 'Data JavaScript exists');
checkFileExists('js/navigation.js', 'Navigation JavaScript exists');
checkFileExists('js/utils.js', 'Utils JavaScript exists');

checkFileExists('manifest.json', 'Manifest file exists');
checkFileExists('service-worker.js', 'Service worker exists');

checkFileExists('assets/icon-192.svg', 'Icon 192x192 exists');
checkFileExists('assets/icon-512.svg', 'Icon 512x512 exists');

checkFileContent('index.html', [
  '<link rel="manifest" href="manifest.json">',
  '<meta name="theme-color"',
  'js/data.js',
  'js/navigation.js'
], 'Home page has required tags');

const pages = ['catalogue.html', 'product.html', 'impact.html', 'support.html', 'about.html'];
pages.forEach(page => {
  checkFileContent(page, [
    '<link rel="manifest" href="manifest.json">',
    '<meta name="theme-color"',
    'js/navigation.js'
  ], `${page} has required tags`);
});

checkFileContent('manifest.json', [
  '"name"',
  '"short_name"',
  '"start_url"',
  '"display"',
  '"icons"',
  '"theme_color"'
], 'Manifest has required fields');

checkFileContent('service-worker.js', [
  'install',
  'activate',
  'fetch',
  'caches'
], 'Service worker has required events');

checkFileContent('css/styles.css', [
  ':root',
  '--color-primary',
  '.bottom-nav',
  '@media'
], 'CSS has design system and responsive styles');

checkFileContent('js/data.js', [
  'impactStats',
  'products',
  'categories',
  'getProductById',
  'getProductsByCategory'
], 'Data module has required exports');

checkFileContent('js/navigation.js', [
  'NAV_ITEMS',
  'initNavigation',
  'getCurrentPage'
], 'Navigation module has required functions');

checkFileContent('js/utils.js', [
  'formatNumber',
  'formatCurrency',
  'showModal',
  'closeModal'
], 'Utils module has required functions');

console.log('\n📊 Validation Results:\n');

if (passes.length > 0) {
  console.log('✅ PASSED (' + passes.length + '):\n');
  passes.forEach(p => console.log('  ' + p));
}

if (warnings.length > 0) {
  console.log('\n⚠️  WARNINGS (' + warnings.length + '):\n');
  warnings.forEach(w => console.log('  ' + w));
}

if (issues.length > 0) {
  console.log('\n❌ ISSUES (' + issues.length + '):\n');
  issues.forEach(i => console.log('  ' + i));
  console.log('\n🔧 Please fix the issues above before deployment.\n');
  process.exit(1);
} else {
  console.log('\n✨ All validation checks passed!\n');
  console.log('📱 PWA is ready for testing and deployment.\n');
  console.log('Next steps:');
  console.log('  1. Test in browser: http://localhost:8000');
  console.log('  2. Test PWA installation');
  console.log('  3. Test offline functionality');
  console.log('  4. Deploy to production\n');
}
