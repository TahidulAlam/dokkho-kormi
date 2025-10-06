"use client";
import DynamicForm from "@/components/shared/form/DynamicForm";
import { FormField } from "@/types/form";
import { Plus } from "lucide-react";
import React, { useState } from "react";

import { z } from "zod";

const cardSchema = z.object({
  cardNumber: z.string().min(19, "Enter a valid card number"),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry"),
  cvv: z.string().length(3, "CVV must be 3 digits"),
  cardholderName: z.string().min(2, "Enter cardholder name"),
});

type CardValues = z.infer<typeof cardSchema>;
const cardFields: FormField<CardValues>[] = [
  {
    name: "cardNumber",
    label: "Card Number",
    type: "text",
    layout: { colSpan: { sm: 1, md: 2 } },
  },
  {
    name: "expiryDate",
    label: "Expiry",
    type: "text",
    layout: { colSpan: { sm: 1, md: 1 } },
  },
  {
    name: "cvv",
    label: "CVV",
    type: "text",
    layout: { colSpan: { sm: 1, md: 1 } },
  },
  {
    name: "cardholderName",
    label: "Name",
    type: "text",
    layout: { colSpan: { sm: 1, md: 2 } },
  },
];
const PaymentSubscription = () => {
  const [cards, setCards] = useState<CardValues[]>([
    {
      cardNumber: "•••• •••• •••• 1234",
      expiryDate: "",
      cvv: "",
      cardholderName: "Trilogy Soft",
    },
  ]);

  const handleAddCard = () => {
    setCards((prev) => [
      ...prev,
      { cardNumber: "", expiryDate: "", cvv: "", cardholderName: "" },
    ]);
  };

  const handleUpdateCard = (index: number, data: CardValues) => {
    const updated = [...cards];
    updated[index] = data;
    setCards(updated);
    alert(`Card ${index + 1} saved:\n` + JSON.stringify(data, null, 2));
  };

  return (
    <div className="min-h-screen max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Payment and Subscription
        </h1>
        <p className="text-gray-600">
          Manage your billing information and subscription plan.
        </p>
      </div>

      {/* Dynamic Forms for each card */}
      <div className="space-y-6">
        {cards.map((card, index) => (
          <DynamicForm
            key={index}
            schema={cardSchema}
            grid={{
              columns: { sm: 1, md: 2 },
              gap: { x: 6, y: 6 },
            }}
            fields={cardFields}
            defaultValues={card}
            onSubmit={(data) => handleUpdateCard(index, data)}
          />
        ))}
      </div>

      {/* Add More */}
      <div className="mt-6">
        <button
          onClick={handleAddCard}
          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-md transition"
        >
          <Plus size={18} />
          Add More
        </button>
      </div>
    </div>
  );
};

export default PaymentSubscription;
