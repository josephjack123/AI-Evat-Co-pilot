// Simple test script for VAT calculation
const calculateVAT = (amount) => {
  if (amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }

  const VAT_RATE = 0.15; // 15% VAT rate in Ghana
  const vatAmount = amount * VAT_RATE;
  const total = amount + vatAmount;

  return {
    amount,
    vatAmount: Math.round(vatAmount * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
};

// Test cases
const testCases = [
  { input: 1000, expectedVAT: 150, expectedTotal: 1150 },
  { input: 500, expectedVAT: 75, expectedTotal: 575 },
  { input: 100, expectedVAT: 15, expectedTotal: 115 },
  { input: 50, expectedVAT: 7.5, expectedTotal: 57.5 },
];

console.log('🧪 Testing VAT Calculator...\n');

testCases.forEach((testCase, index) => {
  try {
    const result = calculateVAT(testCase.input);
    const vatCorrect = result.vatAmount === testCase.expectedVAT;
    const totalCorrect = result.total === testCase.expectedTotal;
    
    console.log(`Test ${index + 1}: Amount GHS ${testCase.input}`);
    console.log(`  VAT: GHS ${result.vatAmount} (Expected: ${testCase.expectedVAT}) ${vatCorrect ? '✅' : '❌'}`);
    console.log(`  Total: GHS ${result.total} (Expected: ${testCase.expectedTotal}) ${totalCorrect ? '✅' : '❌'}`);
    console.log('');
  } catch (error) {
    console.log(`Test ${index + 1}: ❌ Error - ${error.message}`);
  }
});

console.log('✅ VAT Calculator tests completed!');