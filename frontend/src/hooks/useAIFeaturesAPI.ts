import { API_BASE_URL } from "@/lib/utils";
import { useAuth } from "@clerk/react";
import type { AIDataInputDTO, AIDataOutputDTO, RewriteInputDTO, RewriteOutputDTO } from "@/types/index";

export const useAIFeaturesAPI = () => {
  const { getToken } = useAuth();

  const translate = async (note: AIDataInputDTO) => {
    const token = await getToken();
    if (!token) return;

    const response = await fetch(API_BASE_URL + "/api/ai/translate", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    });
    const data: AIDataOutputDTO = await response.json();
    return data.result;
  }

  const summarize = async (note: AIDataInputDTO) => {
    const token = await getToken();
    if (!token) return;

    const response = await fetch(API_BASE_URL + "/api/ai/summarize", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    });
    const data: AIDataOutputDTO = await response.json();
    return data.result;
  }

  const rewrite = async (note: RewriteInputDTO) => {
    const token = await getToken();
    if (!token) return;

    const response = await fetch(API_BASE_URL + "/api/ai/rewrite", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    });
    const data: RewriteOutputDTO = await response.json();
    return data.result;
  }

  return { translate, summarize, rewrite };
}