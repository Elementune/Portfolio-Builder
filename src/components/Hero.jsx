import { useState } from "react"
import {DragDropProvider, KeyboardSensor, PointerSensor} from "@dnd-kit/react"
import DraggableField from "./DraggableField"
import DropZone from "./DropZone"

const ZONES = ["top-left", "top-right", "center", "bottom-left", "bottom-right"]

const SENSORS = [
    PointerSensor.configure({activationConstraints: () => undefined}),
    KeyboardSensor
]

function Hero() {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const [titleZone, setTitleZone] = useState("top-left")
    const [descriptionPlace, setDescriptionPlace] = useState("below") // "above", "below" or a zone
    const [dragging, setDragging] = useState(null) // "title", "description" or null

    const isAttached = descriptionPlace === "above" || descriptionPlace === "below"

    // True when both are in the same row, e.g. top-left and top-right
    const isShared =
        !isAttached &&
        titleZone !== "center" &&
        titleZone.split("-")[0] === descriptionPlace.split("-")[0]

    function handleDragEnd(event) {
        setDragging(null)

        const {source, target} = event.operation
        if (event.canceled || !target) return
        if (source.id === "title") setTitleZone(target.id)
        else setDescriptionPlace(target.id)
    }

    function renderZone(zone) {
        // The title is here, so the description can only go above or below it
        if (dragging === "description" && zone === titleZone) {
            return (
                <>
                    <DropZone id="above" label="above title" />
                    <DropZone id="below" label="below title" />
                </>
            )
        }
        // The description is here, so the title can't be dropped
        if (dragging === "title" && zone === descriptionPlace) {
            return <div className="drop-zone is-taken">taken</div>
        }
        return <DropZone id={zone} label={zone.replace("-", " ")} />
    }

    const descriptionField = (
        <DraggableField
            key="description"
            id="description"
            label="description"
            zone={isAttached ? undefined : descriptionPlace}
            shared={isShared}
            field={
                <textarea
                    className="hero-description"
                    rows={2}
                    placeholder="add small description"
                    aria-label="Short description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            }
        />
    )

    return (
        <section className="hero" aria-label="Portfolio">
            <DragDropProvider
                sensors={SENSORS}
                onDragStart={(event) => setDragging(event.operation.source.id)}
                onDragEnd={handleDragEnd}
            >
                <div className="hero-text">
                    <DraggableField
                        id="title"
                        label="title"
                        zone={titleZone}
                        shared={isShared}
                        above={descriptionPlace === "above" && descriptionField}
                        below={descriptionPlace === "below" && descriptionField}
                        field={
                            <textarea
                                className="hero-title"
                                rows={2}
                                placeholder="add portfolio title"
                                aria-label="Portfolio title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        }
                    />

                    {!isAttached && descriptionField}

                    {dragging && (
                        <div className="drop-zones">
                            {ZONES.map((zone) => (
                                <div key={zone} className="drop-cell" data-cell={zone}>
                                    {renderZone(zone)}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </DragDropProvider>

            <div className="hero-info">
                <button type="button" className="info-btn">click to add info</button>
            </div>
        </section>
    )
}

export default Hero