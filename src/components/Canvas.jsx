import {Plus} from "lucide-react"

function Canvas() {
    return (
        <>
        <section className="canvas" aria-label="Portfolio sections">
            <button type="button" className="add-portfolio-section-btn" aria-label="Add portfolio section">
                <Plus color="#171717" size="1.7em" strokeWidth={0.7} aria-hidden="true"/>
            </button>
        </section>
        </>
    )
}

export default Canvas