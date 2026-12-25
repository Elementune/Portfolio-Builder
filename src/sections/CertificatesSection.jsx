import { createCertificate } from "./createItems"
import CardSection from "./CardSection"
import CertificateLink from "./CertificateLink"

function CertificatesSection({ items, onChange }) {
    return (
        <CardSection
            small
            name="certificate"
            items={items}
            onChange={onChange}
            createItem={createCertificate}
            renderAction={(item, update) => (
                <CertificateLink link={item.link} onChange={(link) => update({ link })} />
            )}
        />
    )
}

export default CertificatesSection