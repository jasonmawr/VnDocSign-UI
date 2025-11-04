import api from "./client";

// BE: POST /auth/login { username, password }
export async function login(username, password) {
  const { data } = await api.post("/auth/login", { username, password });

  // BE trả về: { accessToken, userId, username, fullName, roles }
  if (data?.accessToken) {
    localStorage.setItem("access_token", data.accessToken);
    localStorage.setItem(
      "current_user",
      JSON.stringify({
        userId: data.userId,
        username: data.username,
        fullName: data.fullName,
        roles: data.roles,
      })
    );
  }
  return data;
}