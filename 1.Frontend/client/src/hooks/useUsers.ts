import { useState, useEffect } from "react";

import { User } from "../types/user";
import { fetchUsers } from "../services/api";

export default function useUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetchUsers()
			.then(setUsers)
			.catch(console.error);
  }, []);

  const searchUsers = (term: string) => {
    fetchUsers(term)
			.then(setUsers)
			.catch(console.error);
  };

  return { users, searchUsers };
}
