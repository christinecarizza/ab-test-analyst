import type { ReactNode } from "react";

interface Columns<T> {
    key: string;
    label: ReactNode;
    render?: (row: T, index: number) => ReactNode;
    className?: string;
}

interface TableProps<T> {
    columns: Columns<T>[];
    data: T[];
    getRowId: (row: T) => string;
    renderActions?: (row: T) => ReactNode; // Action buttons for each row (e.g. Delete button)
    toolbar?: ReactNode; // Buttons below the table
    emptyMessage?: string;
}

export default function Table<T>({
    columns,
    data,
    getRowId,
    renderActions,
    toolbar,
    emptyMessage = "No data available.",
}: TableProps<T>) {

    return (
        <div className="container">

            {/* Table */}
            <div className="overflow-hidden border border-gray-300 rounded-lg">
                <table className="w-full border-collapse">
                    <thead className="border-b border-gray-300 bg-gray-100">
                        <tr className="px-4 py-4">
                            {columns.map((column) => (
                                <th 
                                    key={column.key}
                                    className={`px-3 pt-1 pb-3 border-r border-gray-300 last:border-r-0 ${column.className}`}
                                >
                                    {column.label}
                                </th>
                            ))}

                            {renderActions && <th className={`px-3 pt-1 pb-3 border-r border-gray-300 last:border-r-0`}>Actions</th>}
                        </tr>
                    </thead>

                    <tbody>
                        {data.length > 0 ? (
                            data.map((row, index) => (
                                <tr className="border-b border-gray-300 last:border-b-0" key={getRowId(row)}>
                                    {columns.map((column) => (
                                        <td 
                                            key={column.key}
                                            className={`px-3 pt-1 pb-3 border-r border-gray-300 last:border-r-0 ${column.className}`}
                                        >
                                            {column.render
                                                ? column.render(row, index) 
                                                : String(
                                                    (row as Record<string, unknown>)[column.key] ?? ""
                                            )}
                                        </td>
                                    ))}

                                    {renderActions && (
                                        <td className="px-2 py-3">
                                            {renderActions(row)}
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td className="px-2 py-3">{emptyMessage}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Optional toolbar */}
            {toolbar && (
                <div className="flex px-2 py-1 mt-8 gap-4 justify-center align-center">
                    {toolbar}
                </div>
            )}
        </div>
    )
}