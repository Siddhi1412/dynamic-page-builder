const CTASection = ({ heading, subtext, buttonText, buttonLink, text, url }: any) => (
  <div style={{ border: '1px dashed #0070f3', padding: '1rem', marginBottom: '1rem' }}>
    {heading && <h3>{heading}</h3>}
    {subtext && <p>{subtext}</p>}
    {text && <p>{text}</p>}
    <a href={buttonLink || url} target="_blank" rel="noopener noreferrer">
      <button style={{ padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: '#fff', border: 'none' }}>
        {buttonText || text}
      </button>
    </a>
  </div>
);

export default CTASection;
