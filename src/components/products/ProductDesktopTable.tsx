import productsTableHead from "../../constants/productsTableHead";
import type { productTypes } from "../../types/productType";

interface ProductDesktopTableProps {
  products: productTypes[];
  offset: number;
  onSortChange: (field: string) => void;
  getSortIcon: (field: string) => string;
}

const SORTABLE_FIELDS = new Set(["sn", "name", "brand", "category", "price"]);

const ProductDesktopTable = ({
  products,
  offset,
  onSortChange,
  getSortIcon,
}: ProductDesktopTableProps) => {
  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            <tr>
              {productsTableHead.map((tableHead) => {
                const field = tableHead.toLowerCase().replace(/\s+/g, "");
                const isSortable = SORTABLE_FIELDS.has(field) && field !== "sn";

                return (
                  <th
                    key={tableHead}
                    className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                      isSortable
                        ? "cursor-pointer hover:text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                        : ""
                    }`}
                    onClick={() => isSortable && onSortChange(field)}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{tableHead}</span>
                      {isSortable && (
                        <span className="text-gray-400">
                          {getSortIcon(field)}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product, index) => (
              <tr
                key={`${product.name}-${index}`}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {offset + index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {product.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {product.brand}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                  ${product.price.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductDesktopTable;
