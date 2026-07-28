export const testAppSuite = () => {
  console.log('App test suite initialized successfully.');
  return true;
};

if (typeof process !== 'undefined' && process.env.NODE_ENV === 'test') {
  testAppSuite();
}
