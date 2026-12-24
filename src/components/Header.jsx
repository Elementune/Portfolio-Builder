import {Eye} from "lucide-react"

function Header() {
    return (
        <header className="header">
            <Eye color="#9E473B" size="1.3em" strokeWidth={1.5} aria-hidden="true"/>
            <button type="button" className="preview-btn">Preview</button>
        </header>
    )
}

export default Header