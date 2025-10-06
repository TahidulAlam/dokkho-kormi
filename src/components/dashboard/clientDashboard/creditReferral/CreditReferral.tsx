"use client";
import Button from "@/components/shared/ui/button/Button";
import InfoCard from "@/components/shared/ui/card/InfoCard";
import Table, { Column } from "@/components/shared/ui/table/Table";
import Title from "@/components/shared/ui/title/Title";
import { Settings2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { BiExport } from "react-icons/bi";

interface User extends Record<string, unknown> {
  id: number;
  description: string;
  credit: number;
  type: string;
  isActive: boolean;
  date: string;
}
const sampleData: User[] = [
  {
    id: 1,
    description: "Alice Johnson",
    credit: 10,
    type: "Buy",
    isActive: true,
    date: "2023-08-12",
  },
  {
    id: 2,
    description: "Bob Smith",
    credit: -12,
    type: "Used",
    isActive: false,
    date: "2023-09-01",
  },
  {
    id: 3,
    description: "Charlie Davis",
    credit: 80,
    type: "Gift",
    isActive: true,
    date: "2023-07-19",
  },
];

const columns: Column<User>[] = [
  {
    header: "DATE",
    accessor: "date",
    width: "20%",
    cell: (row) =>
      new Date(row.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
  },
  {
    header: "DESCRIPTION",
    accessor: "description",
    width: "25%",
    summary: true,
  },
  {
    header: "CREDIT",
    accessor: "credit",
    width: "30%",
    cell: (row) => (
      <span className={row.credit > 0 ? "text-secondary" : "text-red-600"}>
        {" "}
        {row.credit}
      </span>
    ),
    summary: true,
  },
  {
    header: "TYPE",
    accessor: "type",
    width: "10%",
    cell: (row) => (
      <span
        className={
          ["Buy", "Gift"].includes(row.type)
            ? "text-secondary bg-strok px-2 py-0.5 rounded-xl"
            : "text-red-600 bg-red-200 px-2 py-0.5 rounded-xl"
        }
      >
        {row.type}
      </span>
    ),
  },
  {
    header: "Active",
    accessor: "isActive",
    width: "10%",
    cell: (row) =>
      row.isActive ? (
        <span className="text-green-600 font-semibold">Yes</span>
      ) : (
        <span className="text-gray-500">No</span>
      ),
  },
];
const CreditReferral = () => {
  const router = useRouter();

  return (
    <div>
      <Title className="text-start">Payment and Subscription</Title>
      <h1 className="text-secondary py-2">
        Manage your billing information and subscription plan.
      </h1>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-2 ">
        <InfoCard
          title="বর্তমান প্ল্যান"
          value={0}
          valueLabel="প্রাথমিক প্লান"
          buttonText="কিনুন"
          className="my-2"
          address="credit-balance-history"
          imageSrc="/images/boostImages/BoostImg.png"
          imageAlt="image"
          buttonVariant="secondary"
          showImage
          onButtonClick={() => router.push(`/home/creditsCheckoutPayment/`)}
        />
        <InfoCard
          title="বুস্ট প্রোফাইল"
          value={0}
          valueLabel="আপনার প্রোফাইলকে আরও দৃশ্যমান করুন"
          buttonText="বুস্ট"
          className="my-2"
          imageSrc="/images/boostImages/Rightbanner2.png"
          imageAlt="image"
          showImage
          address="credit-balance-history"
          onButtonClick={() => router.push(`/home/creditsCheckoutPayment/`)}
        />
      </div>
      <div>
        <div>
          <div className="flex justify-between items-center mb-4 mt-11">
            <h1>Credit History</h1>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="!bg-white !text-black border border-strok flex items-center gap-2"
              >
                <Settings2 className="h-5 w-5 text-primary" /> Filter
              </Button>
              <Button
                size="sm"
                className="!bg-white !text-black border border-strok flex items-center gap-2"
              >
                <BiExport className="h-5 w-5 text-primary" /> Export
              </Button>
            </div>
          </div>
          <Table
            data={sampleData}
            columns={columns}
            rowId="id"
            defaultSortField="name"
            defaultSortOrder="asc"
            enableRowSelection
            className="border-0"
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-4 mt-11">
            <h1>Referral record</h1>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="!bg-white !text-black border border-strok flex items-center gap-2"
              >
                <Settings2 className="h-5 w-5 text-primary" /> Filter
              </Button>
            </div>
          </div>
          <Table
            data={sampleData}
            columns={columns}
            rowId="id"
            defaultSortField="name"
            defaultSortOrder="asc"
            enableRowSelection
            className="border-0"
          />
        </div>
      </div>
    </div>
  );
};

export default CreditReferral;
