import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Canvas from './components/Canvas'

function App() {
  return (
    <div className="page">
      <Header/>
      <main className="content">
        <Hero/>
        <Canvas/>
      </main>
    </div>
  )
}

export default App
