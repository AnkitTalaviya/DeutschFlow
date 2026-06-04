import React from 'react';

const PRICING_TABLE_ID = import.meta.env.VITE_STRIPE_PRICING_TABLE_ID ?? 'prctbl_1TYwhJE7DIlzcSAgfy3yF4s7';
const PUBLISHABLE_KEY  = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY   ?? 'pk_test_51TYwkJCjvESSq4KWSUoOR8tLtTdriHhJEIPXmnrhpapuT2GgeqcRXSocGKdfj3jjmNXtpieQUdTn2Dqpvn38bSqa00MJ1xJXf8';

interface StripePricingTableProps {
  customerEmail?: string;
  clientReferenceId?: string;
}

export function StripePricingTable({ customerEmail, clientReferenceId }: StripePricingTableProps) {
  return React.createElement('stripe-pricing-table', {
    'pricing-table-id':   PRICING_TABLE_ID,
    'publishable-key':    PUBLISHABLE_KEY,
    ...(customerEmail      ? { 'customer-email':      customerEmail      } : {}),
    ...(clientReferenceId  ? { 'client-reference-id': clientReferenceId  } : {}),
  });
}
