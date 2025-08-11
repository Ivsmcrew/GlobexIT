import React, { useState } from "react";

import styles from "./App.module.css";
import SearchBar from "./components/SearchBar/SearchBar";
import UserCard from "./components/UserCard/UserCard";
import UserModal from "./components/UserModal/UserModal";
import useUsers from "./hooks/useUsers";
import { User } from "./types/user";

function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const { users, searchUsers } = useUsers();

  return (
    <main className={styles.appContainer}>
      <SearchBar onSearch={searchUsers} />

      <div className={styles.userGrid}>
        {users.length
					? (
						users.map((user) => (
							<UserCard
								key={user.id}
								user={user}
								onClick={() => setSelectedUser(user)}
							/>
        		))
					) : (
						<div>Пользователи не найдены</div>
					)
				}
      </div>

      {selectedUser && (
        <UserModal
					user={selectedUser}
					onClose={() => setSelectedUser(null)}
				/>
      )}
    </main>
  );
}

export default App;
