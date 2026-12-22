import type { CreateNoteDTO, Notes } from "@/types";
import { useAuth } from "@clerk/react";
import { useCallback } from "react";
import { API_BASE_URL } from "@/lib/utils";

export default function useNotesAPI() {
  const {getToken} = useAuth()

  const getAllNotes = useCallback( async () => {
    const token = await getToken()

    if (!token) return

    const response = await fetch(API_BASE_URL + "/api/notes", {
    headers:{
      "Authorization" : `Bearer ${token}`
    }
  })
    const data: {notes: Notes[]} = await response.json();
    return data
  },[getToken])

  const createNewNote = useCallback( async (note: CreateNoteDTO) => {
    const token = await getToken()
    if (!token) return
    const response = await fetch(API_BASE_URL + "/api/notes", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    })
    const data: {note: Notes} = await response.json();
    return data.note
  },[getToken])

  const getNoteById = useCallback(async (id: string) => {
    const token = await getToken()
    if (!token) return

    const response = await fetch(API_BASE_URL + `/api/notes/${id}`, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
    const data: { note: Notes } = await response.json()
    return data.note
  },[getToken]);

  const updateNoteById = async (id: string, note: Partial<Notes>) => {
    const token = await getToken()
    if (!token) return
    const response = await fetch(API_BASE_URL + `/api/notes/${id}`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    })
    const data: { note: Notes } = await response.json()
    return data.note
  };

  const deleteNoteById = async (id: string) => {
    const token = await getToken()
    if (!token) return
    const response = await fetch(API_BASE_URL + `/api/notes/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
    return response.ok
  }

  return { getAllNotes, createNewNote, getNoteById, updateNoteById, deleteNoteById }
}