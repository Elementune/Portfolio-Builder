import RoundButton from "./RoundButton"
import {Plus} from "lucide-react"
import SectionMenu from "./SectionMenu"
import {useRef, useState} from "react"

function Canvas() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const addButton = useRef(null)

    function closeMenu() {
        setIsMenuOpen(false)
        addButton.current.focus()
    }

    function handleSelect(section) {
        console.log("Add section:", section)
        closeMenu()
    }

    function handleClick(event) {
        if (event.target === event.currentTarget) {
            setIsMenuOpen(false)
        }
    }

    function handleKeyDown(event) {
        if (event.key === "Escape" && isMenuOpen) {
            closeMenu()
        }
    }

    return (
        <section
            className="canvas"
            aria-label="Portfolio sections"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
        >
            <RoundButton
                ref={addButton}
                icon={Plus}
                label="Add portfolio section"
                tooltip={isMenuOpen ? undefined : "click to add a section"}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            /> 
            <SectionMenu isOpen={isMenuOpen} onSelect={handleSelect}/>
        </section>
    )
}

export default Canvas