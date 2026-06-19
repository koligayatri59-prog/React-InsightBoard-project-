const BASE = "http://localhost:5000/api";

export const getStats = async () => {
  const res = await fetch(`${BASE}/stats`);
  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${BASE}/users`);
  return res.json();
};

export const addUser = async (user) => {
  const res = await fetch(`${BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return res.json();
};

export const deleteUser = async (id) => {
  const res = await fetch(`${BASE}/users/${id}`, {
    method: "DELETE"
  });
  return res.json();
};