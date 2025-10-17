import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Monte seu PC gamer</h1>
        <p>Escolha componentes compatíveis e veja o orçamento total.</p>
        <div className="toolbar">
          <Link to="/builder" className="btn">
            Montar PC
          </Link>
          <Link to="/catalog" className="btn btn-secondary">
            Ver catálogo
          </Link>
        </div>
      </section>

      <section className="container">
        <div className="text-center mt-4">
          <h2>Por que escolher o PerfectBuilds?</h2>
          <div className="card-grid">
            <div className="card">
              <div className="card-content">
                <h3>Compatibilidade Garantida</h3>
                <p>Nosso sistema verifica automaticamente a compatibilidade entre componentes para evitar problemas na montagem.</p>
              </div>
            </div>
            <div className="card">
              <div className="card-content">
                <h3>Preços Atualizados</h3>
                <p>Mantenha-se atualizado com os melhores preços do mercado de componentes de PC.</p>
              </div>
            </div>
            <div className="card">
              <div className="card-content">
                <h3>Fácil de Usar</h3>
                <p>Interface intuitiva que permite montar seu PC em poucos cliques, mesmo sem conhecimento técnico.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
