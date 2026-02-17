// Export the step order and some helper utilities
export const STEPS = [
  'welcome',
  'product',
  'customer',
  'property',
  'project',
  'quantity',
  'material',
  'budget',
  'timeline',
  'contact',
  'thankyou',
];

export function nextStep(current) {
  const i = STEPS.indexOf(current);
  if (i === -1 || i === STEPS.length - 1) return current;
  return STEPS[i + 1];
}

export default STEPS;
