import { useState } from "react";
import "./App.css";
import { Products } from "./components/Products/Products";
import { SearchInput } from "./components/SearchInput/SearchInput";
import { useDebounce } from "./hooks/useDebounce";

export function App() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  return (
    <div className="container">
      <SearchInput search={search} setSearch={setSearch} />

      <Products search={debouncedSearch} />
    </div>
  );
}
