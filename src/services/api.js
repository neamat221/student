const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

function getUsers() {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup(name, email, password) {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    return { error: "Email already registered" };
  }
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  const { password: _, ...safeUser } = newUser;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
  return { user: safeUser };
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(
    (u) => u.email === email && u.password === password,
  );
  if (!user) {
    return { error: "Invalid email or password" };
  }
  const { password: _, ...safeUser } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
  return { user: safeUser };
}

export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser() {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function getUsersList() {
  const users = getUsers();
  return users.map(({ password: _pw, ...u }) => u);
}

export function getUserById(id) {
  const users = getUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  const { password: _pw, ...safeUser } = user;
  return safeUser;
}

export function createUser(name, email, password) {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    return { error: "Email already exists" };
  }
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  const { password: _, ...safeUser } = newUser;
  return { user: safeUser };
}

export function updateUser(id, name, email) {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return { error: "User not found" };
  const duplicate = users.find((u) => u.email === email && u.id !== id);
  if (duplicate) return { error: "Email already in use" };
  users[index] = { ...users[index], name, email };
  saveUsers(users);
  const { password: _pw, ...safeUser } = users[index];
  return { user: safeUser };
}

export function deleteUser(id) {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return { error: "User not found" };
  users.splice(index, 1);
  saveUsers(users);
  return { success: true };
}
