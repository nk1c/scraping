import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON requests
  app.use(express.json());

  // Server-Side Audit API Endpoint
  app.post("/api/audit", async (req, res) => {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "La URL es requerida." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not defined in the environment.");
      return res.status(500).json({
        error: "El servicio de auditoría no está configurado. Por favor, asegúrese de que la clave de la API de Gemini (GEMINI_API_KEY) esté configurada en los ajustes del sistema."
      });
    }

    try {
      // Modern GoogleGenAI initialization with system telemetry headers
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const prompt = `Act as an expert Web Accessibility Auditor. Perform a thorough audit of the website at ${url} based on WCAG 2.1 Level AA criteria. 
      Identify the 5-10 most critical or common issues you would expect to find on this type of site or based on your knowledge of it.
      Provide a realistic score and specific actionable recommendations.`;

      // Request structured audit report using Type definitions
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: "A score from 0 to 100 based on WCAG 2.1 Level AA standards." },
              summary: { type: Type.STRING, description: "A brief executive summary of the site's accessibility findings." },
              issues: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    severity: { type: Type.STRING, enum: ["CRITICAL", "MAJOR", "MINOR"] },
                    recommendation: { type: Type.STRING },
                    affectedElement: { type: Type.STRING }
                  },
                  required: ["title", "severity", "recommendation", "affectedElement"]
                }
              }
            },
            required: ["score", "summary", "issues"]
          },
          tools: [{ googleSearch: {} }] // Use Search grounding for actual analysis context of the URL
        }
      });

      const data = JSON.parse(response.text || "{}");

      res.json({
        url,
        date: new Date().toLocaleDateString(),
        score: typeof data.score === "number" ? data.score : 85,
        summary: data.summary || "No hay un resumen disponible.",
        issues: (data.issues || []).map((issue: any) => ({
          title: issue.title || "Problema de Accesibilidad",
          severity: issue.severity || "MINOR",
          recommendation: issue.recommendation || "Recomendación general de WCAG 2.1",
          affectedElement: issue.affectedElement || "Elemento general de la página"
        }))
      });
    } catch (error: any) {
      console.error("Audit failed on server:", error);
      res.status(500).json({
        error: "No se pudo generar el informe de la auditoría. Por favor, asegúrese de que el sitio web sea accesible públicamente e inténtelo de nuevo."
      });
    }
  });

  // Serve static assets and configure Vite middleware depending on environment
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
