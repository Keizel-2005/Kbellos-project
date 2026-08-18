function Card({ children, className = '' }) {
  return (
    <div className={`kb-card ${className}`}>
      {children}
    </div>
  );
}

export default Card;