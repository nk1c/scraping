import { AuditReport } from "../types";

export const performAudit = async (url: string): Promise<AuditReport> => {
  try {
    const response = await fetch("/api/audit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "No se pudo realizar la auditoría en este momento.");
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error("performAudit failed:", error);
    throw new Error(error.message || "Fallo al conectar con el servidor de auditoría. Por favor, intente de nuevo.");
  }
};
