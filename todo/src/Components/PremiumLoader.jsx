const PremiumLoader = ({ text = 'Loading' }) => {
  return (
    <div className="premium-loader-wrap">
      <div className="premium-spinner">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="premium-spinner-segment" style={{ '--i': i }} />
        ))}
      </div>
      <p className="premium-loader-text">{text}</p>
    </div>
  )
}

export default PremiumLoader
