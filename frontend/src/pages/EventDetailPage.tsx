import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");

    getEventById(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setEvent(null);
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
  }, [id]);

  if (loading) {
    return (
      <section>
        <p>Yükleniyor...</p>
      </section>
    );
  }

  if (error || !event) {
    return (
      <section>
        <p className="mesaj mesaj-hata" role="alert" style={{ marginBottom: "1rem" }}>
          {error || "Kayıt bulunamadı."}
        </p>
        <Link to="/events" className="buton">
          &larr; Listeye dön
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="bolum-baslik">{event.title}</h2>
      <EventDetail event={event} />
    </section>
  );
}
