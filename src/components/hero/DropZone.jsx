import {useDroppable} from '@dnd-kit/react'
import {pointerIntersection} from '@dnd-kit/collision'

function DropZone({id, label}) {
    const {ref, isDropTarget} = useDroppable({id, collisionDetector: pointerIntersection})

    return (
        <div ref={ref} className={isDropTarget ? "drop-zone is-over" : "drop-zone"}>
            {label}
        </div>
    )
}

export default DropZone