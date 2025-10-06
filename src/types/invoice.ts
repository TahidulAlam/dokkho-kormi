export interface InvoiceItem {
  description: string;
  quantity: number | string;
  price: number;
  subtotal: number;
}

export interface InvoiceProps {
  invoiceNumber?: string;
  billedTo?: string;
  issueDate?: string;
  dueDate?: string;
  paymentMethod?: string;
  amount?: number;
  items?: InvoiceItem[];
  subtotal?: number;
  taxes?: number;
  total?: number;
  status?: 'Paid' | 'Pending' | 'Overdue';
}