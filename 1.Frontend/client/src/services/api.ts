import { User } from "../types/user";

const API_URL = "http://localhost:3000";

export async function fetchUsers(term = ""): Promise<User[]> {
  const url = term ? `${API_URL}?term=${term}` : API_URL;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Ошибка загрузки пользователей");
  }

  const json = await res.json();

	return json.data
}
