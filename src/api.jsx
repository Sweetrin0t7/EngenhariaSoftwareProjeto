const API_URL = import.meta.env.VITE_API_URL;

export async function criarCorrida(data) {
  const res = await fetch(`${API_URL}/rides`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return await res.json();
}
