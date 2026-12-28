export const formatNumber = (value) => (value ?? 0).toLocaleString("vi-VN");

export const formatPrice = (value) => `${formatNumber(value)}₫`;

// "23/12/2026 20:48"
export const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  const day = date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const time = date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  return `${day} ${time}`;
};

// "Lê Hữu Nam" thành "HN"
export const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
