export const getUserProfile = async () => {
  const res = await fetch("/api/users/profile");
  return res.json();
};
