import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useNotesAPI from "@/hooks/useNotesAPI";
import type { autoSaveStatus, Notes, RewriteMode } from "@/types";
import { ArrowLeft, ArrowRight, FileText, Globe, Pencil } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import AutoSaveIndicator from "@/components/note/AutoSaveIndicator";
import { useAIFeaturesAPI } from "@/hooks/useAIFeaturesAPI";
import { detectArabicLanguage } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIntl } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";

export default function NotePage() {
  const [note, setNote] = useState<Notes | null>(null);
  const [userEditing, setUserEditing] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] =
    useState<autoSaveStatus>("initial");
  const { translate, summarize, rewrite } = useAIFeaturesAPI();
  const navigate = useNavigate();
  const { getNoteById, updateNoteById, deleteNoteById } = useNotesAPI();
  const { id } = useParams<{ id: string }>();
  const intl = useIntl();
  const { isRTL } = useLanguage();

  const handleBack = () => {
    navigate(-1);
  };

  const textDirection = detectArabicLanguage(
    note?.title || note?.content || "",
  );

  useEffect(() => {
    const fetchNote = async () => {
      if (!id) return;
      const note = await getNoteById(id);
      if (!note) return;
      setNote(note);
    };
    fetchNote();
  }, [id, getNoteById]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!note) return;
    setNote({ ...note, title: e.target.value });
    setUserEditing(true);
    setAutoSaveStatus("Unsaved Changes");
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!note) return;
    setNote({ ...note, content: e.target.value });
    setUserEditing(true);
    setAutoSaveStatus("Unsaved Changes");
  };

  const handleUpdateNote = useCallback(async () => {
    if (!note || !id) return;
    setAutoSaveStatus("saving...");
    await updateNoteById(id, { title: note.title, content: note.content });
    setUserEditing(false);
    setAutoSaveStatus("saved");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note, updateNoteById]);

  useEffect(() => {
    if (!note || !userEditing) return;
    const timer = setTimeout(() => {
      handleUpdateNote();
    }, 2000);

    return () => clearTimeout(timer);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note?.title, note?.content, userEditing, handleUpdateNote]);

  const handleTranslate = async () => {
    if (!note) return;
    const translatedContent = await translate({ noteId: note.id });
    if (translatedContent) {
      setNote((prev) =>
        prev ? { ...prev, content: translatedContent } : null,
      );
      setUserEditing(true);
      setAutoSaveStatus("Unsaved Changes");
      toast.success(intl.formatMessage({ id: "translatedSuccess" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "translatedError" }));
  };

  const handleSummarize = async () => {
    if (!note) return;
    const summary = await summarize({ noteId: note.id });
    if (summary) {
      setNote((prev) => (prev ? { ...prev, content: summary } : null));
      setUserEditing(true);
      setAutoSaveStatus("Unsaved Changes");
      toast.success(intl.formatMessage({ id: "summarizedSuccess" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "summarizedError" }));
  };

  const handleRewrite = async (mode: RewriteMode) => {
    if (!note) return;
    const result = await rewrite({ noteId: note.id, mode });
    if (result) {
      setNote((prev) => (prev ? { ...prev, content: result } : null));
      setUserEditing(true);
      setAutoSaveStatus("Unsaved Changes");
      toast.success(intl.formatMessage({ id: "rewrittenSuccess" }));
      return;
    }
    toast.error(intl.formatMessage({ id: "rewrittenError" }));
  }

  const handleDeleteNote = async () => {
    if (!note || !id) return;
    const isDeleted = await deleteNoteById(id);
    if (isDeleted) {
      navigate("/");
      toast.success(intl.formatMessage({ id: "deletedSuccess" }));
    }
  };

  if (!note) return <div>{intl.formatMessage({ id: "loading" })}</div>;

  return (
    <GlassCard className="px-6 py-10 sm:px-10 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={handleBack}
            className="cursor-pointer"
          >
            {isRTL ? <ArrowRight /> : <ArrowLeft />}
            {intl.formatMessage({ id: "back" })}
          </Button>
          <AutoSaveIndicator noteStatus={autoSaveStatus} />
        </div>
        <DeleteDialog
          onDelete={handleDeleteNote}
          title={intl.formatMessage({ id: "deleteNoteTitle" })}
          description={intl.formatMessage({ id: "deleteNoteDescription" })}
          buttonText={intl.formatMessage({ id: "delete" })}
        />
      </div>
      <div className="flex items-center gap-4">
        <Button onClick={handleTranslate} className="cursor-pointer">
          <Globe /> {intl.formatMessage({ id: "translate" })}
        </Button>
        <Button onClick={handleSummarize} className="cursor-pointer">
          <FileText /> {intl.formatMessage({ id: "summarize" })}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              <Pencil /> {intl.formatMessage({ id: "changeTone" })}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => handleRewrite("comedy")}>
                {intl.formatMessage({ id: "comedy" })}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleRewrite("casual")}>
                {intl.formatMessage({ id: "casual" })}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleRewrite("formal")}>
                {intl.formatMessage({ id: "formal" })}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex flex-col gap-4">
        <Input
          dir={textDirection}
          value={note?.title || ""}
          placeholder={intl.formatMessage({ id: "noteTitlePlaceholder" })}
          className="bg-transparent dark:bg-transparent focus-visible:ring-0"
          onChange={handleTitleChange}
        />
        <Textarea
          dir={textDirection}
          value={note?.content || ""}
          placeholder={intl.formatMessage({ id: "noteContentPlaceholder" })}
          className="min-h-25 bg-transparent dark:bg-transparent focus-visible:ring-0"
          onChange={handleContentChange}
        />
      </div>
    </GlassCard>
  );
}
