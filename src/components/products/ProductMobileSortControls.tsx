interface ProductMobileSortControlsProps {
  isMobile: boolean;
  hasResults: boolean;
  fields: string[];
  onSortChange: (field: string) => void;
  getSortIcon: (field: string) => string;
}

const ProductMobileSortControls = ({
  isMobile,
  hasResults,
  fields,
  onSortChange,
  getSortIcon,
}: ProductMobileSortControlsProps) => {
  if (!isMobile || !hasResults) {
    return null;
  }

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <span className="text-sm font-medium text-gray-700">Sort by:</span>
      {fields.map((field) => (
        <button
          key={field}
          onClick={() => onSortChange(field)}
          className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
        >
          <span className="capitalize">{field}</span>
          <span className="ml-1 text-gray-400">{getSortIcon(field)}</span>
        </button>
      ))}
    </div>
  );
};

export default ProductMobileSortControls;
