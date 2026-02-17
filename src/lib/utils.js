export const genId = () => Math.random().toString(36).substr(2, 10);

export const genCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
};

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const countVotes = (votes) => {
  const c = {};
  Object.values(votes).forEach((v) => {
    c[v] = (c[v] || 0) + 1;
  });
  return c;
};
