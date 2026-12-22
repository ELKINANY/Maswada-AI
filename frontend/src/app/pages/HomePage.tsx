import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import useNotesAPI from "@/hooks/useNotesAPI";
import { useEffect, useState } from "react";
import type { Notes } from "@/types";
import { useUser } from "@clerk/react";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";

export function HomePage() {
  const { getAllNotes, createNewNote } = useNotesAPI();
  const [notes, setNotes] = useState<Notes[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const intl = useIntl();
  const { isRTL } = useLanguage();

  useEffect(() => {
    const fetchNotes = async () => {
      const notes = await getAllNotes();
      if (!notes || !notes.notes) return [];
      setNotes(notes.notes);
    };
    fetchNotes();
  }, [getAllNotes]);

  const handleCreateNote = async () => {
    const newNote = await createNewNote({
      title: intl.formatMessage({ id: "newNote" }),
      content: intl.formatMessage({ id: "newContent" }),
    });
    if (newNote) {
      navigate(`/note/${newNote.id}`);
    }
  };

  const { user } = useUser();
  if (!user) return <div>{intl.formatMessage({ id: "loading" })}</div>;

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredNotes = normalizedQuery
    ? notes.filter((note) =>
        note.title.toLocaleLowerCase().includes(normalizedQuery),
      )
    : notes;

  return (
    <div className="space-y-12">
      <GlassCard className="px-6 py-10 sm:px-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <h1 className="text-xl font-bold">{intl.formatMessage({ id: "notes" })}</h1>
          <Button onClick={handleCreateNote}>
            <Plus />
            {intl.formatMessage({ id: "addNotes" })}
          </Button>
        </div>
        <div className="relative my-6">
          <Search className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={intl.formatMessage({ id: "searchNotes" })}
            className="pl-8"
          />
        </div>
        <div className="flex flex-col gap-4">
          {filteredNotes.map((note) => (
            <GlassCard key={note.id} className="p-4 hover:cursor-pointer">
              <button
                onClick={() => navigate(`/note/${note.id}`)}
                dir={isRTL ? "rtl" : "ltr"}
                className="w-full text-start hover:cursor-pointer"
              >
                <p className="text-lg font-bold">{note.title}</p>
              </button>
            </GlassCard>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
