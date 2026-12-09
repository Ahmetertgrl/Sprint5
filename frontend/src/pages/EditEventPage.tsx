import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

export default function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!id) {
      setLoadError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setLoadError("");

    getEventById(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setEvent(null);
          setLoadError(getErrorMessage(err));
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

  if (loadError || !event) {
    return (
      <section>
        <p className="mesaj mesaj-hata" role="alert" style={{ marginBottom: "1rem" }}>
          {loadError || "Kayıt bulunamadı."}
        </p>
        <Link to="/admin" className="buton">
          &larr; Yönetime dön
        </Link>
      </section>
    );
  }

  if (user && event.owner !== user._id) {
    return (
      <section>
        <h2 className="bolum-baslik" style={{ marginBottom: "1rem" }}>Etkinlik Güncelle</h2>
        <p className="mesaj mesaj-hata" role="alert" style={{ marginBottom: "1rem" }}>
          Bu etkinliği düzenleme yetkiniz yok. Bu etkinlik size ait değil.
        </p>
        <Link to="/admin" className="buton">
          &larr; Yönetime dön
        </Link>
      </section>
    );
  }

  async function handleUpdate(data: EventFormData) {
    if (!event) return;
    setApiError("");
    setSubmitting(true);
    try {
      await updateEvent(event._id, data);
      navigate("/admin");
    } catch (err) {
      setApiError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2 className="bolum-baslik" style={{ marginBottom: "1rem" }}>Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: toInputDate(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        submitting={submitting}
        apiError={apiError}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
