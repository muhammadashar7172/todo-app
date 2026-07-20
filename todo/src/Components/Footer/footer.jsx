const CopyRight = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="premium-footer">
      <div className="premium-footer-gradient-top" />
      <div className="container">
        <div className="premium-footer-bottom">
          <p className="premium-footer-copy">&copy; {year} Todos. All rights reserved.</p>
          <p className="premium-footer-made">Built with <span className="premium-footer-heart">&hearts;</span> by Your Team</p>
        </div>
      </div>
    </footer>
  )
}

export default CopyRight
