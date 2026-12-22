export type Notes = {
  id: string;
  userId: string;
  title: string;
  content: string;
  summary?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type CreateNoteDTO ={
  title: string;
  content: string;
}

export type UpdateNoteDTO = {
  title?: string;
  content?: string;
}

export type AIDataInputDTO = {
  noteId?: string;
  text?: string;
}

export type AIDataOutputDTO = {
  result: string;
}

export type RewriteInputDTO = {
  noteId?: string;
  text?: string;
  mode: RewriteMode;
}

export type RewriteOutputDTO = {
  result: string;
}

export type RewriteMode = "formal" | "casual" | "comedy";

export type autoSaveStatus = "initial" | "saving..." | "saved" | "Unsaved Changes";