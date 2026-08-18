function AppointmentCard({
  time,
  client,
  service,
  status
}) {
  return (
    <div className="kb-appointment-card">

      <div className="kb-appointment-time">
        {time}
      </div>

      <div className="kb-appointment-client">

        <div className="kb-appointment-avatar">
          {client.charAt(0)}
        </div>

        <div>
          <h4 className="kb-appointment-client-name">
            {client}
          </h4>

          <p className="kb-appointment-service">
            {service}
          </p>
        </div>

      </div>

      <span
        className={`kb-appointment-status ${
          status === 'Confirmada'
            ? 'kb-appointment-status-confirmed'
            : 'kb-appointment-status-pending'
        }`}
      >
        {status}
      </span>

    </div>
  );
}

export default AppointmentCard;