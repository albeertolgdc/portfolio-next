import Link from "next/link";
export default function NotFound(){return(<main className="case" style={{textAlign:"center"}}><p className="kicker">404</p><h1 style={{fontSize:"3rem"}}>Esta pantalla no existe… todavía</h1><p>Puede que el enlace haya cambiado de sitio.</p><p><Link className="btn solid" href="/es">Volver al portfolio</Link></p></main>);}
