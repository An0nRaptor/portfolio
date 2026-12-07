// Responsive WebP from /public/img/<name>-<width>.webp (project screenshots
// come in 640/960/1440). `eager` is for above-the-fold images (load first,
// high priority).
export default function Picture({ name, widths = [640, 960, 1440], sizes, alt, eager = false, width, height, className = "" }) {
    return (
        <img
            src={`/img/${name}-${widths[1] || widths[0]}.webp`}
            srcSet={widths.map(w => `/img/${name}-${w}.webp ${w}w`).join(", ")}
            sizes={sizes}
            alt={alt}
            width={width}
            height={height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            // React 18 only passes this through in lowercase.
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority={eager ? "high" : undefined}
            className={className}
        />
    );
}
