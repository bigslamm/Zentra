import Filter from "./Filter";
export function FilterOperations() {
  return (
    // < className="categories">
    //   <button>Electronics</button>

    //   <button>Clothing</button>

    //   <button>Jewelry</button>

    <Filter
      filterField="discount"
      options={[
        { value: "All", label: "All" },
        { value: "electronics", label: "Electronics" },
        { value: "clothing", label: "Clothing" },
        { value: "footwear", label: "Footwear" },
      ]}
    />
  );
}
