export function toWebUrl(text) {
    const trimmed = text.trim()
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

    try {
        const url = new URL(withProtocol)
        const isValid = url.hostname.includes(".") && !url.username
        return isValid ? url.href : null
    } catch {
        return null
    }
}