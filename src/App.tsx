import Header from './shared/components/header/Header'
import Footer from './shared/components/footer/Footer'
import AthleteDashboard from './features/athletes/AthleteDashboard'
import './App.css'

const App = () => {
  return (
    <>
      <Header />
      <main>
        <AthleteDashboard />
      </main>
      <Footer />
    </>
  )
}

export default App
