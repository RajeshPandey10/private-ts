import type { productTypes } from "../../types/productType";

interface ProductMobileCardListProps {
  products: productTypes[];
  offset: number;
}

const ProductMobileCardList = ({
  products,
  offset,
}: ProductMobileCardListProps) => {
  return (
    <div className="space-y-3">
      {products.map((product, index) => (
        <div
          key={`${product.name}-${index}`}
          className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-150"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900 mb-2">
                {product.name}
              </h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">Brand:</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {product.brand}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">Category:</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {product.category}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-gray-900">
                ${product.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">#{offset + index + 1}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductMobileCardList;
