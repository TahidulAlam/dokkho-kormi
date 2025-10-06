import { InvoiceProps } from "@/types/invoice";
import React from "react";
import Button from "../shared/ui/button/Button";

const Invoice: React.FC<InvoiceProps> = ({
  invoiceNumber = "#020925-013",
  billedTo = "Trilogy Soft",
  issueDate = "September 02, 2025",
  dueDate = "September 02, 2025",
  paymentMethod = "Visa Card",
  amount = 124.0,
  items = [
    {
      description: "Premium Plan",
      quantity: 1,
      price: 99.0,
      subtotal: 99.0,
    },
    {
      description: "Boost Profile",
      quantity: "500 units",
      price: 0.05,
      subtotal: 25.0,
    },
  ],
  subtotal = 124.0,
  taxes = 0.0,
  total = 124.0,
  status = "Paid",
}) => {
  const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
  };

  const formatPrice = (price: number, isPerUnit: boolean = false): string => {
    if (isPerUnit) {
      return `$${price.toFixed(2)}/unit`;
    }
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-lg shadow-sm  mt-14">
      {/* Header */}
      <div className="p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Invoice {invoiceNumber}
            </h1>
            <p className="text-sm text-gray-600">Billed to: {billedTo}</p>
          </div>
          <div className="flex items-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {status}
            </span>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div>
            <p className="text-sm font-medium text-gray-900 mb-1">Issue Date</p>
            <p className="text-sm text-gray-600">{issueDate}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 mb-1">Due Date</p>
            <p className="text-sm text-gray-600">{dueDate}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 mb-1">
              Payment Method
            </p>
            <p className="text-sm text-gray-600">{paymentMethod}</p>
          </div>
          <div className="place-items-end">
            <p className="text-sm font-medium text-gray-900 mb-1">Amount</p>
            <p className="text-xl text-gray-900 font-semibold">
              {formatCurrency(amount)}
            </p>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-4">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Services</h2>

          {/* Table Header */}
          <div className="bg-gray-50 rounded-t-lg border border-gray-200">
            <div className="grid grid-cols-4 gap-4 px-4 py-3">
              <div className="text-sm font-medium text-gray-700">
                Description
              </div>
              <div className="text-sm font-medium text-gray-700">Quantity</div>
              <div className="text-sm font-medium text-gray-700">Price</div>
              <div className="text-sm font-medium text-gray-700 text-right">
                Subtotal
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="border-l border-r border-gray-200 rounded-b-lg">
            {items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-4 gap-4 px-4 py-3 border-b last:rounded-lg border-gray-200"
              >
                <div className="text-sm text-gray-900">{item.description}</div>
                <div className="text-sm text-gray-600">{item.quantity}</div>
                <div className="text-sm text-gray-600">
                  {item.description === "Boost Profile"
                    ? formatPrice(item.price, true)
                    : formatPrice(item.price)}
                </div>
                <div className="text-sm text-gray-900 text-right">
                  {formatCurrency(item.subtotal)}
                </div>
              </div>
            ))}
          </div>

          {/* Totals Section */}
          <div className="flex lg:items-end lg:justify-end w-full">
            <div className="lg:w-1/2 w-full mt-5">
              <div className="lg:px-4 px-0 py-3 space-y-2">
                <div className="flex border-b pb-2 border-gray-200 justify-between items-center">
                  <span className="text-sm text-gray-600">Subtotal</span>
                  <span className="text-sm text-gray-900">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Taxes</span>
                  <span className="text-sm text-gray-900">
                    {formatCurrency(taxes)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900">
                      Total
                    </span>
                    <span className="text-base font-semibold text-gray-900">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col lg:flex-row sm:justify-between sm:items-center justify-center rounded-b-lg bg-gray-50 px-8 pt-5 lg:pb-5 pb-0">
        <p className="order-2 lg:order-1 text-sm text-gray-600 mb-4 sm:mb-0 text-center">
          Thank you for your business!
        </p>
        <div className="order-1 lg:order-2 flex flex-row gap-3 items-center justify-center pb-5 lg:pb-0">
          <div>
            <Button size="sm" className="whitespace-nowrap" variant="outline">
              Share Invoice
            </Button>
          </div>
          <div>
            <Button size="sm" className="whitespace-nowrap" variant="primary">
              Download Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
