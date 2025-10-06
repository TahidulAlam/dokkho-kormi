"use client";
import React, { useState } from "react";
import Table, { Column } from "../shared/ui/table/Table";
import Container from "../shared/container/Container";
import Title from "../shared/ui/title/Title";
import { UserData } from "@/types/profile";
import InfoCard from "../shared/ui/card/InfoCard";
interface UnlockHistoryProps {
  userData: UserData;
}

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

// Column definitions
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
const UnlockHistory: React.FC<UnlockHistoryProps> = ({ userData }) => {
  const { profile } = userData;

  const [isAllSelected, setIsAllSelected] = useState(false);
  return (
    <div>
      <Container maxWidth="5xl">
        <span>{profile?.id}</span>
        <div>
          <Title className="text-start py-4">ক্রেডিট রেকর্ড</Title>
        </div>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-2">
          <InfoCard
            title="ক্রেডিট"
            value={"৫০"}
            valueLabel="ক্রেডিট অবশিষ্ট"
            buttonText="কিনুন"
            buttonColor="green"
            className="my-2 w-full"
            cardBg="bg-blue-100"
            showImage
            imageSrc="/images/credit/image1.png"
            // onButtonClick={() => handlePurchase()}
          />
          <InfoCard
            title="ক্রেডিট"
            value={"৫০"}
            valueLabel="ক্রেডিট অবশিষ্ট"
            buttonText="কিনুন"
            buttonColor="green"
            className="my-2 bg-blue-100 w-full"
            cardBg="bg-blue-100"
            showImage
            imageSrc="/images/credit/image1.png"
            // onButtonClick={() => handlePurchase()}
          />
        </div>
        <Table
          data={sampleData}
          columns={columns}
          rowId="id"
          defaultSortField="name"
          defaultSortOrder="asc"
          enableRowSelection
          isAllSelected={isAllSelected}
          onSelectAll={(checked) => setIsAllSelected(checked)}
          className="border-0"
        />
      </Container>
    </div>
  );
};

export default UnlockHistory;
