import React from "react";

type TableColumn = {
  header: string;
  data: (string | React.ReactNode)[];
};

type TableProps = {
  columns: TableColumn[];
};

const Table: React.FC<TableProps> = ({ columns }) => {
  return (
    <div className="w-[82%] m-auto overflow-x-auto">
      <table
        className="min-w-full border-separate"
        style={{
          borderSpacing: "0",
          borderRadius: "1.25rem",
          overflow: "hidden",
        }}
      >
        <thead className="bg-[#D9D9D9]">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className={`py-4 px-6 ${index === 0 ? "text-[#E45D25]" : "text-[#1E1E1E]"}`}
                style={{
                  textAlign: "center",
                  fontSize: "1.125rem",
                  fontStyle: "normal",
                  fontWeight: 500,
                  lineHeight: "167%",
                  height: "75px",
                  width: index === 0 ? "30%" : "23.33%",
                  minWidth: index === 0 ? "150px" : "120px",
                }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {columns[0].data.map((_, rowIndex) => (
            <tr key={rowIndex} className="bg-white">
              {columns.map((column, colIndex) => (
                <td
                  key={colIndex}
                  className={`py-4 px-6 ${colIndex === 0 ? "text-[#E45D25] text-left" : ""}`}
                  style={{
                    fontSize: "clamp(14px, 2vw, 18px)",
                    fontStyle: "normal",
                    fontWeight: colIndex === 0 ? 500 : 400,
                    lineHeight: "167%",
                    textAlign: colIndex === 0 ? "left" : "center",
                    borderBottom:
                      rowIndex !== columns[0].data.length - 1
                        ? "1px solid rgba(154, 154, 154, 1)"
                        : "none",
                    minWidth: colIndex === 0 ? "150px" : "120px",
                  }}
                >
                  {typeof column.data[rowIndex] === "string" ? (
                    <span className={`${colIndex === 0 ? "block" : ""}`}>
                      {column.data[rowIndex]}
                    </span>
                  ) : (
                    <span className="flex justify-center items-center h-full w-full">
                      {column.data[rowIndex]}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
