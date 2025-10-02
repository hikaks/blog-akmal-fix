import { contentService } from './content-service';

// Test content validation - this can be run in development
export async function testContentValidation() {
  console.log('🔍 Testing content validation...\n');
  
  try {
    const result = await contentService.processAllContent(true);
    
    console.log('📊 Content Validation Summary:');
    console.log(result.summary.overall);
    console.log('\n📝 Articles Summary:');
    console.log(result.summary.articles.summary);
    console.log('\n👥 Authors Summary:');
    console.log(result.summary.authors.summary);
    
    if (result.errors.length > 0) {
      console.log('\n❌ Errors:');
      result.errors.forEach(error => console.log(`  - ${error}`));
    }
    
    if (result.validationResults.articles.some(r => r.warnings.length > 0)) {
      console.log('\n⚠️  Article Warnings:');
      result.validationResults.articles
        .filter(r => r.warnings.length > 0)
        .forEach(r => {
          r.warnings.forEach(warning => {
            console.log(`  - ${warning.field}: ${warning.message}`);
          });
        });
    }
    
    if (result.validationResults.authors.some(r => r.warnings.length > 0)) {
      console.log('\n⚠️  Author Warnings:');
      result.validationResults.authors
        .filter(r => r.warnings.length > 0)
        .forEach(r => {
          r.warnings.forEach(warning => {
            console.log(`  - ${warning.field}: ${warning.message}`);
          });
        });
    }
    
    console.log('\n✅ Content validation test completed!');
    return result;
    
  } catch (error) {
    console.error('❌ Content validation test failed:', error);
    throw error;
  }
}

// Quick validation check
export async function quickValidationCheck() {
  const result = await contentService.processAllContent(true);
  
  const hasErrors = result.errors.length > 0 || 
                   result.validationResults.articles.some(r => !r.isValid) ||
                   result.validationResults.authors.some(r => !r.isValid);
  
  if (hasErrors) {
    console.log('❌ Content validation failed - check the detailed report');
    return false;
  } else {
    console.log('✅ All content passed validation!');
    return true;
  }
}