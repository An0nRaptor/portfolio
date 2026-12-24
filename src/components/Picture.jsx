function Image({ name, widths = [640, 960, 1440], sizes, alt, eager = false, width, height, className = "" }) {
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

// Responsive WebP from /public/img/<name>-<width>.webp (project screenshots
// come in 640/960/1440). `eager` is for above-the-fold images (load first,
// high priority). `dark` adds <name>-dark-<width>.webp for the dark theme:
// both are in the page and CSS shows one, so the pre-rendered HTML is right in
// either theme. They're always lazy, because browsers skip a hidden lazy image.
export default function Picture({ name, dark = false, className = "", eager, ...rest }) {
    // Light-only screenshots are dimmed a little in dark mode so they don't glare.
    if (!dark) return <Image name={name} eager={eager} className={`${className} dark:brightness-[.8]`} {...rest} />;
    return (
        <>
            <Image name={name} className={`${className} dark:hidden`} {...rest} />
            <Image name={`${name}-dark`} className={`${className} hidden dark:block`} {...rest} />
        </>
    );
}
