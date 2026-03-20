import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";

const suffix = <SearchOutlined style={{ fontSize: 16 }} />;

interface SearchInputProps {
  search: string;
  setSearch: (search: string) => void;
}

export function SearchInput({ search, setSearch }: SearchInputProps) {
  return (
    <Input
      placeholder="Введите название товара"
      style={{
        maxWidth: 500,
      }}
      suffix={suffix}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
