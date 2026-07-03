import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: 'Enter a valid corporate email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registrationSchema = z.object({
  companyName: z.string().min(2, { message: 'Company legal name is required' }),
  regNumber: z.string().min(2, { message: 'Commercial registration number is required' }),
  taxId: z.string().min(5, { message: 'Tax ID / EIN must be a valid format' }),
  phone: z.string().min(5, { message: 'Corporate phone number is required' }),
  licenseFileName: z.string().nullable().refine((val) => val !== null, {
    message: 'Please upload your commercial license document to proceed',
  }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

export const checkoutSchema = z.object({
  warehouseId: z.string().min(1, { message: 'Please select a receiving warehouse' }),
  loadingDock: z.string().min(1, { message: 'Loading dock number is required' }),
  deliveryInstructions: z.string().min(1, { message: 'Delivery instructions are required' }),
  shippingAddress: z.string().min(1, { message: 'Shipping address is required' }),
  paymentMethod: z.enum(['credit_line', 'po_number', 'bank_wire']),
  poNumber: z.string().optional(),
  billingName: z.string().min(2, { message: 'Billing name is required' }),
  taxId: z.string().min(2, { message: 'Tax ID / EIN is required' }),
  billingContact: z.string().min(2, { message: 'Billing contact name is required' }),
  billingAddress: z.string().min(2, { message: 'Billing address is required' }),
  accountingEmail: z.string().email({ message: 'Enter a valid billing accounting email' }),
}).refine((data) => {
  if (data.paymentMethod === 'po_number') {
    return !!data.poNumber && data.poNumber.trim().length > 0;
  }
  return true;
}, {
  message: 'Purchase Order (PO) number is required when selecting PO payment terms',
  path: ['poNumber'],
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
