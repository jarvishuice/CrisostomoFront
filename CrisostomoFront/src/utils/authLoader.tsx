import { redirect } from "react-router-dom";

export function authLoader() {
  const token = localStorage.getItem("token");

  if (!token || token.trim() === "") {
    // Redirigir al home si no hay token válido
    return redirect("/chat");
  }

  // Token válido, permite el acceso
  return null;
}