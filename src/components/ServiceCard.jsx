function ServiceCard({
  icon,
  name,
  count,
  percentage
}) {
  return (
    <div className="kb-service-card">

      <div className="kb-service-card-header">

        <div className="kb-service-card-info">

          <div className="kb-service-card-icon">
            <i className={`bi ${icon}`}></i>
          </div>

          <div>

            <h4 className="kb-service-card-name">
              {name}
            </h4>

            <p className="kb-service-card-count">
              {count} servicios realizados
            </p>

          </div>

        </div>

        <span className="kb-service-card-percentage">
          {percentage}%
        </span>

      </div>


      <div className="kb-service-card-progress">

        <div
          className="kb-service-card-progress-bar"
          style={{ width: `${percentage}%` }}
        ></div>

      </div>

    </div>
  );
}

export default ServiceCard;