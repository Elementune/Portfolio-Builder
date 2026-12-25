// The title and description as plain text, in the places they were dragged to
function HeroPreview({ title, description, titleZone, descriptionPlace }) {
    const isAttached = descriptionPlace === "above" || descriptionPlace === "below"

    // Only share a row when both have text
    const isShared =
        !isAttached &&
        title.trim() !== "" &&
        description.trim() !== "" &&
        titleZone.split("-")[0] === descriptionPlace.split("-")[0]

    const titleText = title.trim() && <h1 className="hero-title preview-text">{title}</h1>
    const descriptionText = description.trim() && (
        <p className="hero-description preview-text">{description}</p>
    )

    return (
        <div className="hero-text">
            <div className="field" data-zone={titleZone} data-shared={isShared}>
                {descriptionPlace === "above" && descriptionText}
                {titleText}
                {descriptionPlace === "below" && descriptionText}
            </div>

            {!isAttached && (
                <div className="field" data-zone={descriptionPlace} data-shared={isShared}>
                    {descriptionText}
                </div>
            )}
        </div>
    )
}

export default HeroPreview