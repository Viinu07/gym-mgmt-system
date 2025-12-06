import { Card } from '../ui';

export const DataTable = ({ columns, data, actions }) => {
    return (
        <Card className="overflow-hidden p-0 border border-slate-700">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-slate-700 bg-slate-900/50">
                            {columns.map((col, idx) => (
                                <th key={idx} className="text-left py-4 px-6 text-sm font-semibold text-slate-300">
                                    {col.header}
                                </th>
                            ))}
                            {actions && <th className="text-right py-4 px-6 text-sm font-semibold text-slate-300">Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIdx) => (
                            <tr
                                key={rowIdx}
                                className="border-b border-slate-700/50 last:border-0 hover:bg-slate-800/30 transition-colors"
                            >
                                {columns.map((col, colIdx) => (
                                    <td key={colIdx} className="py-4 px-6 text-sm text-slate-300">
                                        {col.render ? col.render(row) : row[col.accessor]}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="py-4 px-6 text-right">
                                        {actions(row)}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};
