export function Brand({href="#home"}:{href?:string}={}){return <a className="brand" href={href} aria-label="Srishty Interiors home"><span><strong>SRISHTY</strong><small>INTERIORS</small></span></a>}

export function Label({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
