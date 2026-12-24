import "./SectionMenu.css"

const SECTIONS = ["projects", "certificates", "education"]

function SectionMenu({ isOpen, onSelect }) {
    return (
        <div className={isOpen ? "section-menu is-open" : "section-menu"}>
            {SECTIONS.map((section) => (
                <button
                    key={section}
                    type="button"
                    className="section-option"
                    onClick={() => onSelect(section)}
                >
                    {section}
                </button>
            ))}
        </div>
    )
}

export default SectionMenu