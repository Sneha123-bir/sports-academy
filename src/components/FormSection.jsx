
function FormSection({ title, description, children }) {
  return (
    <div className="form-section">
      <div className="form-section-heading">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>

      <div className="form-section-content">
        {children}
      </div>
    </div>
  );
}

export default FormSection;
