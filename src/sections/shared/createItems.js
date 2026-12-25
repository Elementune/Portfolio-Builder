import {createId} from '../../utils/createId'

export const createProject = () => ({id: createId(), heading: "", image: null, blocks: []})

export const createCertificate = () => ({ id: createId(), heading: "", image: null, link: "" })

export const createEducation = () => ({ id: createId(), text: "", url: "" })