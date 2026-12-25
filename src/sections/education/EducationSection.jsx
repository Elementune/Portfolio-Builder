import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import PillButton from "../../components/buttons/PillButton"
import RoundButton from "../../components/buttons/RoundButton"
import { toWebUrl } from "../../utils/toWebUrl"
import { usePreview } from "../../utils/PreviewContext"
import { createEducation } from "../shared/createItems"
import "../../styles/links.css"

const MAX_ROWS = 6

function ProofLink({ url }) {
    const webUrl = toWebUrl(url)

    // Without a valid url there is nowhere to go yet
    if (!webUrl) return <span className="pill-btn is-small proof-link is-disabled">see proof</span>

    return (
        <a className="pill-btn is-small proof-link" href={webUrl} target="_blank" rel="noopener noreferrer">
            see proof
        </a>
    )
}

function EducationSection({ items, onChange }) {
    const isPreview = usePreview()
    const [isEditing, setIsEditing] = useState(true)
    const [activeId, setActiveId] = useState(null) // the line that was clicked last
    const [invalidIds, setInvalidIds] = useState([])

    function addRow() {
        const row = createEducation()
        onChange([...items, row])
        setActiveId(row.id)
    }

    function changeRow(id, changes) {
        onChange(items.map((item) => (item.id === id ? { ...item, ...changes } : item)))
        setInvalidIds(invalidIds.filter((invalidId) => invalidId !== id))
    }

    function deleteRow(id) {
        onChange(items.filter((item) => item.id !== id))
        setInvalidIds(invalidIds.filter((invalidId) => invalidId !== id))
    }

    function handleConfirm(event) {
        event.preventDefault()

        const filled = items.filter((item) => item.text.trim() || item.url.trim())
        const invalid = filled.filter((item) => item.url.trim() && !toWebUrl(item.url))

        if (invalid.length > 0) {
            setInvalidIds(invalid.map((item) => item.id))
            setActiveId(invalid[0].id)
            return
        }

        onChange(filled)
        setActiveId(null)
        setIsEditing(false)
    }

    const visibleItems = isPreview ? items.filter((item) => item.text.trim()) : items

    if (isPreview && visibleItems.length === 0) return null

    if (isPreview || !isEditing) {
        return (
            <section className="education" aria-label="education">
                <h2 className="education-title">education</h2>
                <ul className="education-list">
                    {visibleItems.map((item) => (
                        <li key={item.id} className="education-item">
                            <span>{item.text}</span>
                            {toWebUrl(item.url) && <ProofLink url={item.url} />}
                        </li>
                    ))}
                </ul>
                {!isPreview && (
                    <PillButton small onClick={() => setIsEditing(true)}>edit education</PillButton>
                )}
            </section>
        )
    }

    return (
        <section className="education" aria-label="education">
            <h2 className="education-title">education</h2>
            <form className="education-form" onSubmit={handleConfirm} noValidate>
                <ul className="education-list">
                    {items.map((item, index) => {
                        const isInvalid = invalidIds.includes(item.id)
                        const isActive = item.id === activeId || isInvalid

                        return (
                            <li key={item.id} className="education-row" onFocus={() => setActiveId(item.id)}>
                                <input
                                    className="link-input education-text"
                                    type="text"
                                    placeholder="add education"
                                    aria-label={`Education ${index + 1}`}
                                    autoFocus={item.text === "" && item.id === activeId}
                                    value={item.text}
                                    onChange={(e) => changeRow(item.id, { text: e.target.value })}
                                />
                                {(isActive || item.url) && <ProofLink url={item.url} />}
                                <RoundButton
                                    small
                                    icon={Minus}
                                    label={`Delete education ${index + 1}`}
                                    onClick={() => deleteRow(item.id)}
                                />
                                {isActive && (
                                    <input
                                        className="link-input education-url"
                                        type="text"
                                        inputMode="url"
                                        autoCapitalize="none"
                                        spellCheck={false}
                                        placeholder="add url (optional)"
                                        aria-label={`Proof url ${index + 1}`}
                                        aria-invalid={isInvalid}
                                        value={item.url}
                                        onChange={(e) => changeRow(item.id, { url: e.target.value })}
                                    />
                                )}
                            </li>
                        )
                    })}
                </ul>

                {items.length < MAX_ROWS && (
                    <RoundButton small icon={Plus} label="Add education" tooltip="add education" onClick={addRow} />
                )}

                {invalidIds.length > 0 && (
                    <p className="links-error" role="alert">Check the urls marked in red</p>
                )}

                <PillButton small type="submit">confirm</PillButton>
            </form>
        </section>
    )
}

export default EducationSection