import { Fragment, useRef, useState } from "react"
import { Plus } from "lucide-react"
import RoundButton from "../buttons/RoundButton"
import SectionMenu from "./SectionMenu"
import ProjectsSection from "../../sections/projects/ProjectsSection"
import CertificatesSection from "../../sections/certificates/CertificatesSection"
import EducationSection from "../../sections/education/EducationSection"
import { createCertificate, createEducation, createProject } from "../../sections/shared/createItems"
import { createId } from "../../utils/createId"
import { usePreview } from "../../utils/PreviewContext"
import "../../sections/shared/sections.css"

// What to show for each menu option, and what a new section starts with
const SECTION_TYPES = {
    projects: { Section: ProjectsSection, createItem: createProject },
    certificates: { Section: CertificatesSection, createItem: createCertificate },
    education: { Section: EducationSection, createItem: createEducation },
}

function Canvas() {
    const isPreview = usePreview()
    const [sections, setSections] = useState([]) // [{ id, type, items }]
    const [insertAt, setInsertAt] = useState(null) // where the next section goes, or null when the menu is closed
    const clickedButton = useRef(null)

    const isMenuOpen = insertAt !== null

    function toggleMenu(event, index) {
        clickedButton.current = event.currentTarget
        setInsertAt(insertAt === index ? null : index)
    }

    function handleSelect(type) {
        const newSection = { id: createId(), type, items: [SECTION_TYPES[type].createItem()] }
        setSections(sections.toSpliced(insertAt, 0, newSection))
        setInsertAt(null)
    }

    function updateItems(id, items) {
        setSections(sections.map((section) => (section.id === id ? { ...section, items } : section)))
    }

    function handleClick(event) {
        // Clicking anything except a button closes the menu
        if (!event.target.closest("button")) setInsertAt(null)
    }

    function handleKeyDown(event) {
        if (event.key === "Escape" && isMenuOpen) {
            setInsertAt(null)
            clickedButton.current.focus()
        }
    }

    function renderAddButton(index) {
        return (
            <RoundButton
                icon={Plus}
                label="Add portfolio section"
                tooltip={isMenuOpen ? undefined : "click to add a section"}
                aria-expanded={insertAt === index}
                onClick={(event) => toggleMenu(event, index)}
            />
        )
    }

    return (
        <section
            className={sections.length > 0 ? "canvas has-sections" : "canvas"}
            aria-label="Portfolio sections"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
        >
            {!isPreview && sections.length === 0 && renderAddButton(0)}

            {sections.map((section, index) => {
                const { Section } = SECTION_TYPES[section.type]

                return (
                    <Fragment key={section.id}>
                        <Section
                            items={section.items}
                            onChange={(items) => updateItems(section.id, items)}
                        />
                        {!isPreview && renderAddButton(index + 1)}
                    </Fragment>
                )
            })}

            {!isPreview && <SectionMenu isOpen={isMenuOpen} onSelect={handleSelect} />}
        </section>
    )
}

export default Canvas