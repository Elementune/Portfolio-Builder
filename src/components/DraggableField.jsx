import {useDraggable} from '@dnd-kit/react'
import {GripVertical} from 'lucide-react'

function DraggableField({id, label, zone, shared, field, above, below}) {
    const {ref, handleRef, isDragging} = useDraggable({id})

    return (
        <div ref={ref} className={isDragging ? "field is-dragging" : "field"} data-zone={zone} data-shared={shared}>
            {above}
            <div className="field-row">
                <button ref={handleRef} type="button" className="drag-handle" aria-label={`Move ${label}`}>
                    <GripVertical size="1.25rem" strokeWidth={1.5} aria-hidden="true"/>
                </button>
                {field}
            </div>
            {below}
        </div>
    )
}

export default DraggableField