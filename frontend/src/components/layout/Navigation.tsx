import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav style={{ alignItems: "center" }}>
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>

      {user ? (
        <>
          <NavLink to="/admin">Yönetim</NavLink>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontWeight: 600, color: "var(--renk-ana)" }}>{user.name}</span>
            <button type="button" className="buton" onClick={handleLogout}>
              Çıkış
            </button>
          </div>
        </>
      ) : (
        <>
          <NavLink to="/login">Giriş</NavLink>
          <NavLink to="/register">Kayıt</NavLink>
        </>
      )}
    </nav>
  );
}
