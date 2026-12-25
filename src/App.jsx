import { useState } from 'react'
import './styles/App.css'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import Canvas from './components/canvas/Canvas'
import PillButton from './components/buttons/PillButton'
import { PreviewContext } from './utils/PreviewContext'
import './styles/preview.css'

function App() {
  const [isPreview, setIsPreview] = useState(false)

  return (
    <PreviewContext value={isPreview}>
      <div className={isPreview ? "page is-preview" : "page"}>
        {!isPreview && <Header onPreview={() => setIsPreview(true)}/>}
        <main className="content">
          <Hero/>
          <Canvas/>
        </main>
        {isPreview && (
          <div className="exit-preview">
            <PillButton small onClick={() => setIsPreview(false)}>go back to edit mode</PillButton>
          </div>
        )}
      </div>
    </PreviewContext>
  )
}

export default App