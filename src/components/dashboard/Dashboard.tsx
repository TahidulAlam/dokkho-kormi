// "use client";
// import React from "react";
// import Title from "../shared/ui/title/Title";
// import Table, { Column } from "../shared/ui/table/Table";
// import Button from "../shared/ui/button/Button";

// interface User extends Record<string, unknown> {
//   id: number;
//   description: string;
//   credit: number;
//   type: string;
//   isActive: boolean;
//   date: string;
// }

// const sampleData: User[] = [
//   {
//     id: 1,
//     description: "Alice Johnson",
//     credit: 10,
//     type: "Buy",
//     isActive: true,
//     date: "2023-08-12",
//   },
//   {
//     id: 2,
//     description: "Bob Smith",
//     credit: -12,
//     type: "Used",
//     isActive: false,
//     date: "2023-09-01",
//   },
//   {
//     id: 3,
//     description: "Charlie Davis",
//     credit: 80,
//     type: "Gift",
//     isActive: true,
//     date: "2023-07-19",
//   },
// ];

// // Column definitions
// const columns: Column<User>[] = [
//   {
//     header: "DATE",
//     accessor: "date",
//     width: "20%",
//     cell: (row) =>
//       new Date(row.date).toLocaleDateString("en-US", {
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//       }),
//   },
//   {
//     header: "DESCRIPTION",
//     accessor: "description",
//     width: "25%",
//     summary: true,
//   },
//   {
//     header: "CREDIT",
//     accessor: "credit",
//     width: "30%",
//     cell: (row) => (
//       <span className={row.credit > 0 ? "text-secondary" : "text-red-600"}>
//         {" "}
//         {row.credit}
//       </span>
//     ),
//     summary: true,
//   },
//   {
//     header: "TYPE",
//     accessor: "type",
//     width: "10%",
//     cell: (row) => (
//       <span
//         className={
//           ["Buy", "Gift"].includes(row.type)
//             ? "text-secondary bg-strok px-2 py-0.5 rounded-xl"
//             : "text-red-600 bg-red-200 px-2 py-0.5 rounded-xl"
//         }
//       >
//         {row.type}
//       </span>
//     ),
//   },
//   {
//     header: "Active",
//     accessor: "isActive",
//     width: "10%",
//     cell: (row) =>
//       row.isActive ? (
//         <span className="text-green-600 font-semibold">Yes</span>
//       ) : (
//         <span className="text-gray-500">No</span>
//       ),
//   },
// ];
// const Dashboard = () => {
//   return (
//     <div>
//       <Title className="text-start pb-2">Dashboard</Title>
//       <h1 className="text-secondary text-sm">
//         An overview of your activity and key metrics.
//       </h1>
//       <h1 className="mt-6 mb-4 text-xl text-black">Summary</h1>
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
//           <h1 className="mb-2">Total Hired</h1>
//           <h1 className="text-3xl text-black">120</h1>
//         </div>
//         <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
//           <h1 className="mb-2">Profile Unlocked</h1>
//           <h1 className="text-3xl text-black">120</h1>
//         </div>
//         <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
//           <h1 className="mb-2">Credit</h1>
//           <h1 className="text-3xl text-black">120</h1>
//         </div>
//         <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
//           <h1 className="mb-2">Referral</h1>
//           <h1 className="text-3xl text-black">120</h1>
//         </div>
//       </div>
//       <div className="lg:mt-10 mt-9">
//         <h1 className="font-bold text-xl py-4">Transaction History</h1>
//         <Table
//           data={sampleData}
//           columns={columns}
//           rowId="id"
//           defaultSortField="name"
//           defaultSortOrder="asc"
//           enableRowSelection
//           className="border-0"
//         />
//         <div className="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-10">
//           <div>
//             <div className="flex justify-between mb-4">
//               <h1>Credit History</h1>
//               <Button className="!bg-strok !text-secondary !text-sm">
//                 View All
//               </Button>
//             </div>
//             <Table
//               data={sampleData}
//               columns={columns}
//               rowId="id"
//               defaultSortField="name"
//               defaultSortOrder="asc"
//               enableRowSelection
//               className="border-0"
//             />
//           </div>
//           <div>
//             <div className="flex justify-between mb-4">
//               <h1>Referral History</h1>
//               <Button className="!bg-strok !text-secondary !text-sm">
//                 View All
//               </Button>
//             </div>
//             <Table
//               data={sampleData}
//               columns={columns}
//               rowId="id"
//               defaultSortField="name"
//               defaultSortOrder="asc"
//               enableRowSelection
//               className="border-0"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

"use client";
import React from "react";
import Title from "../shared/ui/title/Title";
import Table, { Column } from "../shared/ui/table/Table";
import Button from "../shared/ui/button/Button";

interface User extends Record<string, unknown> {
  id: number;
  description: string;
  credit: number;
  type: string;
  isActive: boolean;
  date: string;
}

interface DashboardProps {
  userType: string;
  userId: string;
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
    cell: (row) => (
      <span
        className={
          row.isActive ? "text-green-600 font-semibold" : "text-gray-500"
        }
      >
        {row.isActive ? "Yes" : "No"}
      </span>
    ),
  },
];

const Dashboard = ({ userType, userId }: DashboardProps) => {
  // Log userType and userId to the console
  React.useEffect(() => {
    console.log("User Type:", userType);
    console.log("User ID:", userId);
  }, [userType, userId]);

  return (
    <div>
      <Title className="text-start pb-2">Dashboard</Title>
      <h1 className="text-secondary text-sm">
        An overview of your activity and key metrics.
      </h1>
      {/* <h1>{userType}</h1>
      <h1>{userId}</h1> */}
      <h1 className="mt-6 mb-4 text-xl text-black">Summary</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
          <h1 className="mb-2">Total Hired</h1>
          <h1 className="text-3xl text-black">120</h1>
        </div>
        <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
          <h1 className="mb-2">Profile Unlocked</h1>
          <h1 className="text-3xl text-black">120</h1>
        </div>
        <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
          <h1 className="mb-2">Credit</h1>
          <h1 className="text-3xl text-black">120</h1>
        </div>
        <div className="border border-strok text-secondary p-4 rounded-lg w-full shadow-xs">
          <h1 className="mb-2">Referral</h1>
          <h1 className="text-3xl text-black">120</h1>
        </div>
      </div>
      <div className="lg:mt-10 mt-9">
        <h1 className="font-bold text-xl py-4 text-black">
          Transaction History
        </h1>
        <Table
          data={sampleData}
          columns={columns}
          rowId="id"
          defaultSortField="name"
          defaultSortOrder="asc"
          enableRowSelection
          className="border-0"
        />
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-10">
          <div>
            <div className="flex justify-between mb-4">
              <h1 className="text-black">Credit History</h1>
              <div>
                <Button className="!bg-strok !text-secondary !text-sm">
                  View All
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
            <div className="flex justify-between mb-4">
              <h1 className="text-black">Referral History</h1>
              <div>
                <Button className="!bg-strok !text-secondary !text-sm">
                  View All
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
    </div>
  );
};

export default Dashboard;
