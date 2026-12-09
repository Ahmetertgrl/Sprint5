import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getUpcomingEvents()
      .then((list) => {
        if (!cancelled) {
          setUpcoming(list);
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
  }, []);

  return (
    <section>
      <h2 className="bolum-baslik" style={{ marginBottom: "1rem" }}>Yaklaşan Etkinlikler</h2>

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <EventList events={upcoming.slice(0, 2)} emptyText="Henüz etkinlik yok." />
      )}

      <Link
        className="buton"
        to="/events"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          backgroundColor: "#15803d",
          color: "white",
          textDecoration: "none",
        }}
      >
        Tüm etkinlikleri gör
      </Link>
    </section>
  );
}
