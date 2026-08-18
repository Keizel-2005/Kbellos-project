import Card from './Card';

function StatCard({
  icon,
  label,
  value,
  description,
  iconClass = ''
}) {
  return (
    <Card className="kb-stat-card">

      <div className="kb-stat-card-header">

        <div className={`kb-stat-card-icon ${iconClass}`}>
          <i className={`bi ${icon}`}></i>
        </div>

      </div>

      <div className="kb-stat-card-content">

        <p className="kb-stat-card-label">
          {label}
        </p>

        <h3 className="kb-stat-card-value">
          {value}
        </h3>

        <p className="kb-stat-card-description">
          {description}
        </p>

      </div>

    </Card>
  );
}

export default StatCard;