import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";

export default function AdminPage() {
  const { events, loading, error, refreshEvents, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    setDeletingId(id);
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section>
      <h2 className="bolum-baslik" style={{ marginBottom: "1rem" }}>Etkinlik Yönetimi</h2>

      <div style={{ marginBottom: "1rem" }}>
        <Link
          to="/admin/new"
          className="buton"
          style={{
            display: "inline-block",
            backgroundColor: "#15803d",
            color: "white",
            textDecoration: "none",
            padding: "0.6rem 1rem",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          + Yeni etkinlik
        </Link>
      </div>

      {actionError && (
        <p className="mesaj mesaj-hata" role="alert" style={{ marginBottom: "1rem" }}>
          {actionError}
        </p>
      )}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p style={{ color: "#64748b" }}>Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{event.date}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/${event._id}/edit`}
                          className="buton"
                          style={{
                            textDecoration: "none",
                            backgroundColor: "#15803d",
                            color: "white",
                            padding: "0.4rem 0.8rem",
                            borderRadius: "4px",
                          }}
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton buton-sil"
                          disabled={deletingId === event._id}
                          onClick={() => handleDelete(event._id, event.title)}
                          style={{
                            cursor: deletingId === event._id ? "not-allowed" : "pointer",
                            padding: "0.4rem 0.8rem",
                            borderRadius: "4px",
                          }}
                        >
                          {deletingId === event._id ? "Siliniyor..." : "Sil"}
                        </button>
                      </>
                    ) : (
                      <span style={{ color: "#64748b", fontSize: "0.85rem" }}>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
