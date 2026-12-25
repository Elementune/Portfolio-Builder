import { Plus } from "lucide-react"
import RoundButton from "../../components/buttons/RoundButton"
import { usePreview } from "../../utils/PreviewContext"
import EditableText from "../../components/fields/EditableText"
import ImagePicker from "../../components/fields/ImagePicker"

const MAX_CARDS = 3

function isEmpty(item) {
    return !item.heading.trim() && !item.image && !item.link && !item.blocks?.some((block) => block.value.trim())
}

// The row of images shared by projects and certificates
function CardSection({ name, items, onChange, createItem, renderAction, small = false }) {
    const isPreview = usePreview()
    const visibleItems = isPreview ? items.filter((item) => !isEmpty(item)) : items

    function updateItem(id, changes) {
        onChange(items.map((item) => (item.id === id ? { ...item, ...changes } : item)))
    }

    if (visibleItems.length === 0) return null

    return (
        <section className={small ? "cards is-small" : "cards"} aria-label={`${name}s`}>
            {visibleItems.map((item, index) => {
                const isLast = index === visibleItems.length - 1
                const update = (changes) => updateItem(item.id, changes)

                return (
                    <article key={item.id} className="card">
                        <EditableText
                            as="h2"
                            className="card-heading"
                            placeholder={`${name} heading`}
                            value={item.heading}
                            onChange={(heading) => update({ heading })}
                        />

                        <div className="card-media">
                            <div className="card-action">{renderAction(item, update)}</div>
                            <ImagePicker image={item.image} onChange={(image) => update({ image })} />

                            {!isPreview && isLast && items.length < MAX_CARDS && (
                                <div className="card-add">
                                    <RoundButton
                                        small
                                        icon={Plus}
                                        label={`Add another ${name}`}
                                        onClick={() => onChange([...items, createItem()])}
                                    />
                                </div>
                            )}
                        </div>
                    </article>
                )
            })}
        </section>
    )
}

export default CardSection