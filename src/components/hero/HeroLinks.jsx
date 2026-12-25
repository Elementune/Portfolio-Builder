import { useRef, useState } from "react"
import { Minus, Plus } from "lucide-react"
import PillButton from "../buttons/PillButton"
import RoundButton from "../buttons/RoundButton"
import "../../styles/links.css"
import { toWebUrl } from "../../utils/toWebUrl"
import { usePreview } from "../../utils/PreviewContext"

const MAX_LINKS = 6


// "https://github.com/" is shown as "github.com"
function toLabel(url) {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "")
}

function HeroLinks() {
    const isPreview = usePreview()
    const [links, setLinks] = useState([]) // [{ id, url }]
    const [isEditing, setIsEditing] = useState(false)
    const [invalidIds, setInvalidIds] = useState([])
    const nextId = useRef(1)

    function addLink() {
        if (links.length >= MAX_LINKS) return
        const id = nextId.current++
        setLinks([...links, { id, url: "" }])
    }

    function startAdding() {
        setIsEditing(true)
        addLink()
    }

    function changeLink(id, url) {
        setLinks(links.map((link) => (link.id === id ? { ...link, url } : link)))
        setInvalidIds(invalidIds.filter((invalidId) => invalidId !== id))
    }

    function deleteLink(id) {
        setLinks(links.filter((link) => link.id !== id))
        setInvalidIds(invalidIds.filter((invalidId) => invalidId !== id))
    }

    function handleConfirm(event) {
        event.preventDefault() // stop the browser reloading the page

        const filled = links.filter((link) => link.url.trim() !== "")
        const checked = filled.map((link) => ({ id: link.id, url: toWebUrl(link.url.trim()) }))
        const invalid = checked.filter((link) => link.url === null)

        if (invalid.length > 0) {
            setInvalidIds(invalid.map((link) => link.id))
            return
        }

        setLinks(checked)
        setIsEditing(false)
    }

    // Preview: only the links that work, without buttons
    if (isPreview) {
        const urls = links.map((link) => toWebUrl(link.url)).filter((url) => url !== null)

        return (
            <div className="hero-info">
                <ul className="links-list is-preview">
                    {urls.map((url, index) => (
                        <li key={index}>
                            <a className="link" href={url} target="_blank" rel="noopener noreferrer">
                                {toLabel(url)}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    // 1. Editing
    if (isEditing) {
        return (
            <form className="hero-info links" onSubmit={handleConfirm} noValidate>
                <ul className="links-list">
                    {links.map((link, index) => (
                        <li key={link.id} className="link-row">
                            <input
                                className="link-input"
                                type="text"
                                inputMode="url"
                                autoCapitalize="none"
                                spellCheck={false}
                                autoFocus={link.url === ""}
                                placeholder="add url"
                                aria-label={`Url ${index + 1}`}
                                aria-invalid={invalidIds.includes(link.id)}
                                value={link.url}
                                onChange={(e) => changeLink(link.id, e.target.value)}
                            />
                            <RoundButton
                                small
                                icon={Minus}
                                label={`Delete url ${index + 1}`}
                                onClick={() => deleteLink(link.id)}
                            />
                        </li>
                    ))}
                </ul>

                {links.length < MAX_LINKS && (
                    <RoundButton small icon={Plus} label="Add url" tooltip="add url" onClick={addLink} />
                )}

                {invalidIds.length > 0 && (
                    <p className="links-error" role="alert">Check the urls marked in red</p>
                )}

                <div className="links-action">
                    <PillButton small type="submit">confirm</PillButton>
                </div>
            </form>
        )
    }

    // 2. Confirmed, with at least one url
    if (links.length > 0) {
        return (
            <div className="hero-info links">
                <ul className="links-list">
                    {links.map((link) => (
                        <li key={link.id}>
                            <a className="link" href={link.url} target="_blank" rel="noopener noreferrer">
                                {toLabel(link.url)}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="links-action">
                    <PillButton small onClick={() => setIsEditing(true)}>edit urls</PillButton>
                </div>
            </div>
        )
    }

    // 3. Nothing added yet
    return (
        <div className="hero-info">
            <PillButton tooltip="add links" onClick={startAdding}>click to add info</PillButton>
        </div>
    )
}

export default HeroLinks