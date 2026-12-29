import Link from "next/link";
export default function NotFound(){return <div className="container content-page"><span className="eyebrow">404 / NOT FOUND</span><h1>This page took<br /><em>a different route.</em></h1><p className="page-lede">The page may have moved, or it may not exist yet.</p><Link className="button button-dark" href="/">Return home ↗</Link></div>}
