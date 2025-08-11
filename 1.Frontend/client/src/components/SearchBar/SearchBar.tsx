import React, { useState } from "react";

import styles from "./SearchBar.module.css";
import searchIcon from "../../assets/icons/search.svg";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [term, setTerm] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTerm(value);
    onSearch(value);
  };

  return (
    <search className={styles.searchBar}>
      <input
        type="text"
        value={term}
        onChange={handleChange}
        placeholder=""
      />
			<img
				src={searchIcon}
				alt="Поиск"
				className={styles.icon}
			/>
    </search>
  );
}
