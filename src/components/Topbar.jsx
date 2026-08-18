function Topbar() {
  const currentHour = new Date().getHours();

  let greeting;

  if (currentHour < 12) {
    greeting = 'Buenos días';
  } else if (currentHour < 18) {
    greeting = 'Buenas tardes';
  } else {
    greeting = 'Buenas noches';
  }

  return (
    <header className="kb-topbar">

      <div className="kb-topbar-welcome">
        <p className="kb-topbar-greeting">
          {greeting}
        </p>

        <h1 className="kb-topbar-title">
          ¡Hola, Karol!
        </h1>
      </div>

      <div className="kb-topbar-actions">

        <button
          className="kb-topbar-notification"
          type="button"
          aria-label="Notificaciones"
        >
          <i className="bi bi-bell"></i>

          <span className="kb-topbar-notification-badge">
            3
          </span>
        </button>

        <div className="kb-topbar-user">

          <div className="kb-topbar-avatar">
            S
          </div>

          <div className="kb-topbar-user-info">
            <span className="kb-topbar-user-name">
              Karol Herrera
            </span>

            <span className="kb-topbar-user-role">
              Administrador
            </span>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;