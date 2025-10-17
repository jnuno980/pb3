import Header from './Header'

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>
        <div className="container">
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} PerfectBuilds</p>
        </div>
      </footer>
    </>
  )
}
