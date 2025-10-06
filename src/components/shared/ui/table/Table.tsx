/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, {
  useMemo,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { FaSort, FaSortUp, FaSortDown } from "react-icons/fa";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => any);
  cell?: (row: T) => React.ReactNode;
  searchable?: boolean;
  fixed?: "left" | "right";
  stickyAfter?: number;
  width?: string;
  widthClassName?: string;
  ariaLabel?: string;
  hidden?: boolean;
  headerClassName?: string;
  headerButtonClassName?: string;
  cellClassName?: string | ((row: T, rowIndex: number) => string);
  sortIconClassName?: string;
  summary?: boolean; // show in accordion title
}

interface TableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: Column<T>[];
  defaultSortField?: keyof T;
  defaultSortOrder?: "asc" | "desc";
  rowId?: keyof T;
  ariaLabel?: string;
  className?: string;
  tableContainerClassName?: string;
  tableClassName?: string;
  theadClassName?: string;
  tbodyClassName?: string;
  headerRowClassName?: string;
  headerButtonClassName?: string;
  cellClassName?: string;
  rowClassName?: string | ((row: T, rowIndex: number) => string);
  noDataClassName?: string;
  sortAscIcon?: React.ReactNode;
  sortDescIcon?: React.ReactNode;
  sortDefaultIcon?: React.ReactNode;
  enableRowSelection?: boolean;
  isAllSelected?: boolean;
  onSelectAll?: (isChecked: boolean) => void;
}

// convert px/rem/em/fraction/percent into CSS width
const parseColumnWidth = (w?: string): string => {
  if (!w) return "auto";
  const trimmed = String(w).trim();
  if (/^\d+%$/.test(trimmed)) return trimmed;
  if (/^\d+\/\d+$/.test(trimmed)) {
    const [num, den] = trimmed.split("/").map(Number);
    return `${(num / den) * 100}%`;
  }
  if (/^\d+(\.\d+)?(px|rem|em)$/.test(trimmed)) return trimmed;
  return "auto";
};

const Table = <T extends Record<string, unknown>>({
  data,
  columns,
  defaultSortField,
  defaultSortOrder = "asc",
  rowId,
  ariaLabel = "Data Table",
  className = "",
  tableContainerClassName = "border border-gray-100 rounded-md max-h-[500px] overflow-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent",
  tableClassName = "table-auto min-w-full border-separate border-spacing-0 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent",
  theadClassName = "sticky top-0 z-30",
  tbodyClassName = "text-start",
  headerRowClassName = "",
  headerButtonClassName,
  cellClassName,
  rowClassName = "",
  noDataClassName = "px-4 py-4 text-gray-500 text-center",
  sortAscIcon = <FaSortUp />,
  sortDescIcon = <FaSortDown />,
  sortDefaultIcon = <FaSort className="text-gray-400" />,
  enableRowSelection = false,
  isAllSelected = false,
  onSelectAll = () => {},
}: TableProps<T>) => {
  // build column stable key
  const buildStableKey = (col: Column<T>, index: number) =>
    typeof col.accessor === "function" ? `__fn_${index}` : String(col.accessor);

  const [sortField, setSortField] = useState<string | undefined>(
    defaultSortField ? String(defaultSortField) : undefined
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">(defaultSortOrder);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  // refs and height tracking
  const detailsRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [rowHeights, setRowHeights] = useState<{ [key: string]: number }>({});

  const toggleRow = (rowKey: string) => {
    setExpandedRows((prev) => {
      const copy = new Set(prev);
      if (copy.has(rowKey)) {
        copy.delete(rowKey);
      } else {
        copy.add(rowKey);
      }
      return copy;
    });
  };

  useEffect(() => {
    expandedRows.forEach((rowKey) => {
      const el = detailsRefs.current[rowKey];
      if (el) {
        setRowHeights((prev) => ({ ...prev, [rowKey]: el.scrollHeight }));
      }
    });
  }, [expandedRows]);

  const visibleColumns = useMemo(
    () => columns.filter((c) => !c.hidden),
    [columns]
  );
  const headerKeys = useMemo(
    () => visibleColumns.map((c, i) => buildStableKey(c, i)),
    [visibleColumns]
  );
  const columnMap = useMemo(
    () => new Map(visibleColumns.map((c, i) => [headerKeys[i], c] as const)),
    [visibleColumns, headerKeys]
  );

  const sortedData = useMemo(() => {
    if (!sortField) return data;
    const column = columnMap.get(sortField);
    if (!column) return data;

    const getValue = (item: T) =>
      typeof column.accessor === "function"
        ? column.accessor(item)
        : item[column.accessor as keyof T];

    const compare = (a: unknown, b: unknown) => {
      const dir = sortOrder === "asc" ? 1 : -1;

      if (a == null && b == null) return 0;
      if (a == null) return -1 * dir;
      if (b == null) return 1 * dir;

      if (typeof a === "number" && typeof b === "number") return (a - b) * dir;
      if (typeof a === "boolean" && typeof b === "boolean")
        return (+a - +b) * dir;
      if (a instanceof Date && b instanceof Date)
        return (a.getTime() - b.getTime()) * dir;

      const aTime = typeof a === "string" ? Date.parse(a) : NaN;
      const bTime = typeof b === "string" ? Date.parse(b) : NaN;
      if (!Number.isNaN(aTime) && !Number.isNaN(bTime))
        return (aTime - bTime) * dir;

      return String(a).localeCompare(String(b)) * dir;
    };

    return [...data].sort((ra, rb) => compare(getValue(ra), getValue(rb)));
  }, [data, sortField, sortOrder, columnMap]);

  const handleSort = useCallback((colKey: string) => {
    setSortField((prev) => {
      if (prev === colKey) {
        setSortOrder((order) => (order === "asc" ? "desc" : "asc"));
        return colKey;
      }
      setSortOrder("asc");
      return colKey;
    });
  }, []);

  const renderCell = (col: Column<T>, row: T) => {
    const rawValue =
      typeof col.accessor === "function"
        ? col.accessor(row)
        : row[col.accessor as keyof T];

    const content = col.cell ? col.cell(row) : rawValue;

    if (
      typeof content === "string" ||
      typeof content === "number" ||
      typeof content === "boolean" ||
      React.isValidElement(content) ||
      content === null ||
      content === undefined
    ) {
      return content;
    }

    return String(content);
  };

  return (
    <div
      className={`w-full text-xs font-medium overflow-x-auto ${className}`}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      {/* Desktop Table */}
      <div className={`${tableContainerClassName} hidden sm:block`}>
        <table className={tableClassName}>
          <colgroup>
            {visibleColumns.map((col, idx) => (
              <col
                key={`col-${idx}`}
                className={col.widthClassName}
                style={
                  !col.widthClassName
                    ? { width: parseColumnWidth(col.width) }
                    : undefined
                }
              />
            ))}
          </colgroup>
          <thead className={theadClassName}>
            <tr className={headerRowClassName}>
              {visibleColumns.map((col, idx) => {
                const colKey = headerKeys[idx];
                const isSorted = sortField === colKey;
                const ariaSort = isSorted
                  ? sortOrder === "asc"
                    ? "ascending"
                    : "descending"
                  : "none";

                if (col.accessor === "selection" && enableRowSelection) {
                  return (
                    <th key={idx} scope="col">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={(e) => onSelectAll(e.target.checked)}
                        aria-label="Select all rows"
                      />
                    </th>
                  );
                }

                return (
                  <th
                    key={idx}
                    scope="col"
                    className={`px-4 py-4 font-semibold whitespace-nowrap bg-[#E8EAEE] ${
                      col.headerClassName || "text-gray-600"
                    }`}
                    aria-sort={ariaSort}
                  >
                    <button
                      type="button"
                      className={`flex items-center gap-1 w-full text-start ${
                        headerButtonClassName ?? ""
                      } ${col.headerButtonClassName ?? ""}`}
                      onClick={() => handleSort(colKey)}
                      aria-label={`Sort by ${col.header}`}
                    >
                      {col.header}
                      {isSorted
                        ? sortOrder === "asc"
                          ? sortAscIcon
                          : sortDescIcon
                        : sortDefaultIcon}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className={tbodyClassName}>
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={visibleColumns.length} className={noDataClassName}>
                  No data available
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => {
                const key =
                  rowId && row[rowId] != null
                    ? String(row[rowId])
                    : `row-${rowIndex}`;
                return (
                  <tr key={key} className={rowClassName as string}>
                    {visibleColumns.map((col, colIndex) => {
                      const content = renderCell(col, row);
                      return (
                        <td
                          key={colIndex}
                          className={`px-4 py-3 border-b border-gray-100 text-gray-900 whitespace-nowrap ${
                            cellClassName ?? ""
                          }`}
                          style={
                            !col.widthClassName
                              ? { width: parseColumnWidth(col.width) }
                              : undefined
                          }
                        >
                          {content ?? <span className="text-gray-400">-</span>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Accordion Table */}
      <div className="block sm:hidden border border-gray-100 rounded-md overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-strok">
            <tr>
              <th colSpan={visibleColumns.filter((c) => c.summary).length}>
                <div className="flex justify-between items-center px-4 py-2 text-sm font-semibold text-gray-700">
                  {visibleColumns
                    .filter((c) => c.summary)
                    .map((col, idx) => (
                      <span key={idx}>{col.header}</span>
                    ))}
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {sortedData.map((row, rowIndex) => {
              const key =
                rowId && row[rowId] != null
                  ? String(row[rowId])
                  : `row-${rowIndex}`;
              const isExpanded = expandedRows.has(key);

              const summaryCols = visibleColumns.filter((c) => c.summary);
              const detailCols = visibleColumns.filter((c) => !c.summary);

              const handleRowClick = (e: React.MouseEvent) => {
                const target = e.target as HTMLElement;
                if (target.closest("a")) return;
                toggleRow(key);
              };

              return (
                <React.Fragment key={key}>
                  <tr
                    className="border-b border-b-gray-200 cursor-pointer hover:bg-gray-50"
                    onClick={handleRowClick}
                  >
                    <td
                      colSpan={summaryCols.length}
                      className="px-4 py-2 text-sm"
                    >
                      <div className="flex justify-between items-center">
                        {/* Left: first summary + chevron */}
                        <div className="flex items-center gap-2">
                          <span>{renderCell(summaryCols[0], row)}</span>
                          {isExpanded ? (
                            <ChevronUp size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </div>
                        {/* Right: second summary */}
                        {summaryCols[1] && (
                          <div>{renderCell(summaryCols[1], row)}</div>
                        )}
                      </div>
                    </td>
                  </tr>

                  {/* Expanded details */}
                  <tr>
                    <td colSpan={summaryCols.length} className="p-0">
                      <div
                        className="overflow-hidden transition-all duration-500 ease-in-out"
                        style={{
                          maxHeight: isExpanded ? rowHeights[key] ?? 0 : 0,
                        }}
                      >
                        <div
                          ref={(el) => {
                            detailsRefs.current[key] = el;
                          }}
                          className="px-4 py-2 space-y-2"
                        >
                          {detailCols.map((col, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm border-b border-b-gray-200 last:border-0 py-1"
                            >
                              <span className="font-semibold">
                                {col.header}
                              </span>
                              <span className="text-gray-700">
                                {renderCell(col, row) ?? "-"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
