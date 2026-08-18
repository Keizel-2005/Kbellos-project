function ClientCard({
  name,
  phone,
  lastVisit
}) {
  return (
    <div className="kb-client-card">

      <div className="kb-client-avatar">
        {name.charAt(0)}
      </div>

      <div className="kb-client-info">

        <h4 className="kb-client-name">
          {name}
        </h4>

        <p className="kb-client-phone">
          {phone}
        </p>

      </div>

      <span className="kb-client-last-visit">
        {lastVisit}
      </span>

    </div>
  );
}

export default ClientCard;