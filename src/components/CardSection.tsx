const CardSection = ({ title, description, content }: any) => (
  <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
    <h3>{title}</h3>
    <p>{description || content}</p>
  </div>
);

export default CardSection;
