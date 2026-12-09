import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import type { CampusEvent, Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export default function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getEvents({
      search: searchText.trim() || undefined,
      category: category || undefined,
    })
      .then((list) => {
        if (!cancelled) {
          setEvents(list);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [searchText, category]);

  const isFiltered = Boolean(searchText.trim() || category);

  return (
    <section>
      <h2 className="bolum-baslik" style={{ marginBottom: "1rem" }}>Tüm Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        onCategoryChange={setCategory}
        categories={CATEGORIES}
      />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <>
          {events.length > 0 && (
            <p style={{ marginBottom: "1rem", color: "#64748b" }}>
              {events.length} etkinlik listeleniyor.
            </p>
          )}
          <EventList
            events={events}
            emptyText={isFiltered ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."}
          />
        </>
      )}
    </section>
  );
}
