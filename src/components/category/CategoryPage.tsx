/* eslint-disable prefer-const */
// "use client";
// import React, { useState, useMemo, useCallback } from "react";
// // import userCard, { user } from "../home/homePage/topRateduser/userCard";
// import { ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
// import Container from "../shared/container/Container";
// import ProfileCard from "../home/homePage/topRatedWorker/ProfileCard";
// import { UserProfile } from "@/types/profile";

// // Move static data outside component to prevent recreation on every render
// const users: UserProfile[] = [
//   {
//     id: "user1",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 2.0,
//     experience: 2,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
//   {
//     id: "user2",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 4.4,
//     experience: 1,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
//   {
//     id: "user3",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 4.1,
//     experience: 3,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
//   {
//     id: "user4",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 3.8,
//     experience: 5,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
//   {
//     id: "user5",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 4.1,
//     experience: 3,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
//   {
//     id: "user6",
//     name: "মোঃ শরিফ",

//     profileImage: "/workerImage.png",
//     rating: 2.8,
//     experience: 6,
//     completedJobs: 10,

//     address: {
//       district: "ঢাকা, বাংলাদেশ",
//       occupation: "সহকারি বাবুর্চি",
//     },
//   },
// ];
// const POPULAR_SEARCHES = ["বাবুর্চি", "রান্নাঘর", "প্রধান বাবুর্চি", "সহকারি"];
// const ITEMS_PER_PAGE = 8;

// const CategoryPage = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [sortBy, setSortBy] = useState("name");
//   const [filterBy, setFilterBy] = useState("all");
//   const [showSortDropdown, setShowSortDropdown] = useState(false);
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);

//   // Close dropdowns when clicking outside
//   const closeDropdowns = useCallback(() => {
//     setShowSortDropdown(false);
//     setShowFilterDropdown(false);
//   }, []);

//   // Memoize filtered and sorted users to avoid recalculating on every render
//   const filteredUsers = useMemo(() => {
//     return users
//       .filter((user) => {
//         const matchesSearch =
//           (user.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
//           (user.address?.occupation || "")
//             .toLowerCase()
//             .includes(searchQuery.toLowerCase());

//         const matchesFilter =
//           filterBy === "all" ||
//           (filterBy === "assistant" &&
//             (user.address?.occupation || "").includes("সহকারি")) ||
//           (filterBy === "head" &&
//             (user.address?.occupation || "").includes("প্রধান"));

//         return matchesSearch && matchesFilter;
//       })
//       .sort((a, b) => {
//         switch (sortBy) {
//           case "rating":
//             return (b.rating ?? 0) - (a.rating ?? 0);
//           case "experience":
//           case "experience":
//             return (b.experience ?? 0) - (a.experience ?? 0);
//           case "name":
//           default:
//             return (a.name || "").localeCompare(b.name || "");
//         }
//       });
//   }, [searchQuery, filterBy, sortBy]);

//   // Memoize pagination data
//   const { totalPages, currentusers } = useMemo(() => {
//     const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
//     const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
//     const currentusers = filteredUsers.slice(
//       startIndex,
//       startIndex + ITEMS_PER_PAGE
//     );

//     return { totalPages, currentusers };
//   }, [filteredUsers, currentPage]);

//   const handlePageChange = useCallback((page: number) => {
//     setCurrentPage(page);
//   }, []);

//   const handlePreviousPage = useCallback(() => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   }, [currentPage]);

//   const handleNextPage = useCallback(() => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//     }
//   }, [currentPage, totalPages]);

//   const handlePopularSearch = useCallback((searchTerm: string) => {
//     setSearchQuery(searchTerm);
//     setCurrentPage(1);
//   }, []);

//   const handleSortChange = useCallback((sortType: string) => {
//     setSortBy(sortType);
//     setShowSortDropdown(false);
//     setCurrentPage(1);
//   }, []);

//   const handleFilterChange = useCallback((filterType: string) => {
//     setFilterBy(filterType);
//     setShowFilterDropdown(false);
//     setCurrentPage(1);
//   }, []);

//   // Render pagination buttons efficiently
//   const renderPaginationButtons = () => {
//     if (totalPages <= 1) return null;

//     const buttons = [];
//     const maxVisiblePages = 5;
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//     const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

//     if (endPage - startPage + 1 < maxVisiblePages) {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1);
//     }

//     for (let page = startPage; page <= endPage; page++) {
//       buttons.push(
//         <button
//           key={page}
//           onClick={() => handlePageChange(page)}
//           className={`px-3 py-2 rounded-lg text-sm font-medium ${
//             currentPage === page
//               ? "bg-green-600 text-white"
//               : "border border-strok text-gray-700 hover:bg-gray-50"
//           }`}
//         >
//           {page}
//         </button>
//       );
//     }

//     return buttons;
//   };

//   return (
//     <div className="min-h-screen" onClick={closeDropdowns}>
//       <div className="p-4">
//         <Container>
//           {/* Search Input */}
//           <div className="flex-1 bg-strok rounded-lg mb-4">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="খুঁজুন..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-2 pr-10 py-2 rounded-lg focus:ring-0 focus:border-transparent focus:outline-none"
//               />
//               <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-secondary text-white p-1 rounded">
//                 <Search className="h-4 w-4" />
//               </button>
//             </div>
//           </div>

//           {/* Controls Row */}
//           <div className="flex flex-col lg:flex-row gap-3 items-center justify-between w-full mb-4">
//             <div className="flex gap-3 w-full justify-between">
//               <div className="relative">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowSortDropdown(!showSortDropdown);
//                     setShowFilterDropdown(false);
//                   }}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-strok rounded-lg hover:bg-gray-50 text-sm w-full lg:w-auto"
//                 >
//                   Sort By
//                   <ChevronDown className="h-4 w-4" />
//                 </button>

//                 {showSortDropdown && (
//                   <div
//                     className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <button
//                       onClick={() => handleSortChange("name")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         sortBy === "name" ? "bg-green-50 text-green-600" : ""
//                       }`}
//                     >
//                       নাম অনুসারে
//                     </button>
//                     <button
//                       onClick={() => handleSortChange("rating")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         sortBy === "rating" ? "bg-green-50 text-green-600" : ""
//                       }`}
//                     >
//                       রেটিং অনুসারে
//                     </button>
//                     <button
//                       onClick={() => handleSortChange("experience")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         sortBy === "experience"
//                           ? "bg-green-50 text-green-600"
//                           : ""
//                       }`}
//                     >
//                       অভিজ্ঞতা অনুসারে
//                     </button>
//                   </div>
//                 )}
//               </div>
//               <div className="hidden lg:flex items-center gap-2">
//                 <p className="text-sm text-gray-600 whitespace-nowrap">
//                   জনপ্রিয় অনুসন্ধান:
//                 </p>
//                 <div className="flex flex-wrap gap-2">
//                   {POPULAR_SEARCHES.map((search, index) => (
//                     <button
//                       key={index}
//                       onClick={() => handlePopularSearch(search)}
//                       className="px-3 py-1 bg-white border border-strok text-gray-700 rounded-lg text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
//                     >
//                       {search}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//               <div className="relative">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowFilterDropdown(!showFilterDropdown);
//                     setShowSortDropdown(false);
//                   }}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-strok rounded-lg hover:bg-gray-50 text-sm w-full lg:w-auto"
//                 >
//                   Filter
//                   <ChevronDown className="h-4 w-4" />
//                 </button>

//                 {showFilterDropdown && (
//                   <div
//                     className="absolute top-full right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <button
//                       onClick={() => handleFilterChange("all")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         filterBy === "all" ? "bg-green-50 text-green-600" : ""
//                       }`}
//                     >
//                       সব ধরনের
//                     </button>
//                     <button
//                       onClick={() => handleFilterChange("head")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         filterBy === "head" ? "bg-green-50 text-green-600" : ""
//                       }`}
//                     >
//                       প্রধান বাবুর্চি
//                     </button>
//                     <button
//                       onClick={() => handleFilterChange("assistant")}
//                       className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
//                         filterBy === "assistant"
//                           ? "bg-green-50 text-green-600"
//                           : ""
//                       }`}
//                     >
//                       সহকারি বাবুর্চি
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="lg:hidden mb-4">
//             <p className="text-sm text-gray-600 mb-2">জনপ্রিয় অনুসন্ধান:</p>
//             <div className="flex flex-wrap gap-2">
//               {POPULAR_SEARCHES.map((search, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handlePopularSearch(search)}
//                   className="px-3 py-1 bg-white border border-strok text-gray-700 rounded-lg text-sm hover:bg-gray-100 transition-colors"
//                 >
//                   {search}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </Container>
//       </div>

//       <Container className="mt-4">
//         {/* Results Info */}
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
//           <p className="text-sm text-gray-600">
//             {filteredUsers.length} জন কর্মী পাওয়া গেছে
//             {searchQuery && (
//               <span className="font-medium"> {searchQuery} এর জন্য</span>
//             )}
//           </p>
//           {totalPages > 0 && (
//             <p className="text-sm text-gray-500">
//               পৃষ্ঠা {currentPage} / {totalPages}
//             </p>
//           )}
//         </div>

//         {filteredUsers.length > 0 ? (
//           <>
//             <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
//               {currentusers.map((user) => (
//                 <ProfileCard key={user.id} user={user} />
//               ))}
//             </div>

//             {totalPages > 0 && (
//               <div className="flex items-center justify-center mt-8 gap-2">
//                 <button
//                   onClick={handlePreviousPage}
//                   disabled={currentPage === 1}
//                   className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                   aria-label="Previous page"
//                 >
//                   <ChevronLeft className="h-5 w-5" />
//                 </button>

//                 {renderPaginationButtons()}

//                 <button
//                   onClick={handleNextPage}
//                   disabled={currentPage === totalPages}
//                   className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                   aria-label="Next page"
//                 >
//                   <ChevronRight className="h-5 w-5" />
//                 </button>
//               </div>
//             )}
//           </>
//         ) : (
//           /* No Results State */
//           <div className="text-center py-12">
//             <div className="text-gray-400 mb-4">
//               <Search className="h-16 w-16 mx-auto" />
//             </div>
//             <h3 className="text-lg font-medium text-gray-900 mb-2">
//               কোন কর্মী পাওয়া যায়নি
//             </h3>
//             <p className="text-gray-500">
//               অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন বা ফিল্টার পরিবর্তন করুন
//             </p>
//           </div>
//         )}
//       </Container>
//     </div>
//   );
// };

// export default CategoryPage;
"use client";
import React, { useState, useMemo, useCallback } from "react";
// import userCard, { user } from "../home/homePage/topRateduser/userCard";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import Container from "../shared/container/Container";
import ProfileCard from "../home/homePage/topRatedWorker/ProfileCard";
import { UserProfile } from "@/types/profile";

// Move static data outside component to prevent recreation on every render
const users: UserProfile[] = [
  {
    id: "user1",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 2.0,
    experience: 2,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user2",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.4,
    experience: 1,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user3",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.1,
    experience: 3,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user4",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 3.8,
    experience: 5,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user5",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 4.1,
    experience: 3,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
  {
    id: "user6",
    name: "মোঃ শরিফ",

    profileImage: "/workerImage.png",
    rating: 2.8,
    experience: 6,
    completedJobs: 10,

    address: {
      district: "ঢাকা, বাংলাদেশ",
      occupation: "সহকারি বাবুর্চি",
    },
  },
];
const POPULAR_SEARCHES = ["বাবুর্চি", "রান্নাঘর", "প্রধান বাবুর্চি", "সহকারি"];
const ITEMS_PER_PAGE = 8;

const CategoryPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterBy, setFilterBy] = useState("all");
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  // Close dropdowns when clicking outside
  const closeDropdowns = useCallback(() => {
    setShowSortDropdown(false);
    setShowFilterDropdown(false);
  }, []);

  // Memoize filtered and sorted users to avoid recalculating on every render
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const matchesSearch =
          (user.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (user.address?.occupation || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

        const matchesFilter =
          filterBy === "all" ||
          (filterBy === "assistant" &&
            (user.address?.occupation || "").includes("সহকারি")) ||
          (filterBy === "head" &&
            (user.address?.occupation || "").includes("প্রধান"));

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "rating":
            return (b.rating ?? 0) - (a.rating ?? 0);
          case "experience":
            return (b.experience ?? 0) - (a.experience ?? 0);
          case "name":
          default:
            return (a.name || "").localeCompare(b.name || "");
        }
      });
  }, [searchQuery, filterBy, sortBy]);

  // Memoize pagination data
  const { totalPages, currentusers } = useMemo(() => {
    const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentusers = filteredUsers.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

    return { totalPages, currentusers };
  }, [filteredUsers, currentPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handlePreviousPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }, [currentPage]);

  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, totalPages]);

  const handlePopularSearch = useCallback((searchTerm: string) => {
    setSearchQuery(searchTerm);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((sortType: string) => {
    setSortBy(sortType);
    setShowSortDropdown(false);
    setCurrentPage(1);
  }, []);

  const handleFilterChange = useCallback((filterType: string) => {
    setFilterBy(filterType);
    setShowFilterDropdown(false);
    setCurrentPage(1);
  }, []);

  const renderPaginationButtons = () => {
    if (totalPages <= 1) return null;

    const buttons = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className={`px-3 py-2 rounded-lg text-sm font-medium ${
            currentPage === 1
              ? "bg-green-600 text-white"
              : "border border-strok text-gray-700 hover:bg-gray-50"
          }`}
        >
          1
        </button>
      );
      if (startPage > 2) {
        buttons.push(
          <span
            key="start-ell"
            className="px-3 py-2 text-sm font-medium text-gray-700"
          >
            ...
          </span>
        );
      }
    }

    // Main page buttons
    for (let page = startPage; page <= endPage; page++) {
      buttons.push(
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`px-3 py-2 rounded-lg text-sm font-medium ${
            currentPage === page
              ? "bg-green-600 text-white"
              : "border border-strok text-gray-700 hover:bg-gray-50"
          }`}
        >
          {page}
        </button>
      );
    }

    // End ellipsis and last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(
          <span
            key="end-ell"
            className="px-3 py-2 text-sm font-medium text-gray-700"
          >
            ...
          </span>
        );
      }
      buttons.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className={`px-3 py-2 rounded-lg text-sm font-medium ${
            currentPage === totalPages
              ? "bg-green-600 text-black"
              : "border border-strok text-gray-700 hover:bg-gray-50"
          }`}
        >
          {totalPages}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="min-h-screen" onClick={closeDropdowns}>
      <div className="p-4">
        <Container>
          {/* Search Input */}
          <div className="flex-1 bg-strok rounded-lg mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="খুঁজুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-2 pr-10 py-2 rounded-lg focus:ring-0 focus:border-transparent focus:outline-none text-black"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-secondary text-white p-1 rounded">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Controls Row */}
          <div className="flex flex-col lg:flex-row gap-3 items-center justify-between w-full mb-4">
            <div className="flex gap-3 w-full justify-between">
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSortDropdown(!showSortDropdown);
                    setShowFilterDropdown(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-black bg-white border border-strok rounded-lg hover:bg-gray-50 text-sm w-full lg:w-auto"
                >
                  Sort By
                  <ChevronDown className="h-4 w-4 text-secondary" />
                </button>

                {showSortDropdown && (
                  <div
                    className="absolute top-full left-0 mt-1 w-48 text-gray-500 bg-white border border-gray-200 rounded-lg shadow-lg z-20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleSortChange("name")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        sortBy === "name" ? "bg-green-50 text-green-600" : ""
                      }`}
                    >
                      নাম অনুসারে
                    </button>
                    <button
                      onClick={() => handleSortChange("rating")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        sortBy === "rating" ? "bg-green-50 text-green-600" : ""
                      }`}
                    >
                      রেটিং অনুসারে
                    </button>
                    <button
                      onClick={() => handleSortChange("experience")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        sortBy === "experience"
                          ? "bg-green-50 text-green-600"
                          : ""
                      }`}
                    >
                      অভিজ্ঞতা অনুসারে
                    </button>
                  </div>
                )}
              </div>
              <div className="hidden lg:flex items-center gap-2">
                <p className="text-sm text-gray-600 whitespace-nowrap">
                  জনপ্রিয় অনুসন্ধান:
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handlePopularSearch(search)}
                      className="px-3 py-1 bg-white border border-strok text-gray-700 rounded-lg text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowFilterDropdown(!showFilterDropdown);
                    setShowSortDropdown(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-black bg-white border border-strok rounded-lg hover:bg-gray-50 text-sm w-full lg:w-auto"
                >
                  Filter
                  <ChevronDown className="h-4 w-4 text-secondary" />
                </button>

                {showFilterDropdown && (
                  <div
                    className="absolute top-full right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20 text-gray-500"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleFilterChange("all")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        filterBy === "all" ? "bg-green-50 text-green-600" : ""
                      }`}
                    >
                      সব ধরনের
                    </button>
                    <button
                      onClick={() => handleFilterChange("head")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        filterBy === "head" ? "bg-green-50 text-green-600" : ""
                      }`}
                    >
                      প্রধান বাবুর্চি
                    </button>
                    <button
                      onClick={() => handleFilterChange("assistant")}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 text-sm ${
                        filterBy === "assistant"
                          ? "bg-green-50 text-green-600"
                          : ""
                      }`}
                    >
                      সহকারি বাবুর্চি
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:hidden mb-4">
            <p className="text-sm text-gray-600 mb-2">জনপ্রিয় অনুসন্ধান:</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handlePopularSearch(search)}
                  className="px-3 py-1 bg-white border border-strok text-gray-700 rounded-lg text-sm hover:bg-gray-100 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container className="mt-4">
        {/* Results Info */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-sm text-gray-600">
            {filteredUsers.length} জন কর্মী পাওয়া গেছে
            {searchQuery && (
              <span className="font-medium"> {searchQuery} এর জন্য</span>
            )}
          </p>
          {totalPages > 0 && (
            <p className="text-sm text-gray-500">
              পৃষ্ঠা {currentPage} / {totalPages}
            </p>
          )}
        </div>

        {filteredUsers.length > 0 ? (
          <>
            <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
              {currentusers.map((user) => (
                <ProfileCard key={user.id} user={user} />
              ))}
            </div>

            {totalPages > 0 && (
              <div className="flex items-center justify-center mt-8 gap-2">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="First page"
                >
                  <ChevronsLeft className="h-5 w-5" />
                </button>

                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {renderPaginationButtons()}

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-strok hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Last page"
                >
                  <ChevronsRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* No Results State */
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              কোন কর্মী পাওয়া যায়নি
            </h3>
            <p className="text-gray-500">
              অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন বা ফিল্টার পরিবর্তন করুন
            </p>
          </div>
        )}
      </Container>
    </div>
  );
};

export default CategoryPage;
