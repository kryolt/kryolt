export default function PagePlaceholder({ eyebrow, title, description }) {
    return (
        <section className="page-placeholder">
            <div className="page-container">
                <span className="page-eyebrow">{eyebrow}</span>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </section>
    );
}