// Portada de acceso SOLO para Zizi (pedido especial). A diferencia de la de
// @creart/tienda-core/AccessGate, no bloquea la página: ocupa el lugar del hero
// de la home, así se puede hacer scroll y usar el menú sin ingresar.
// "Acceso minorista" lleva a /cuenta/login (Zizi usa price_visibility =
// 'logged_in': el minorista también tiene que ingresar para ver precios).
import Link from 'next/link'

interface Props {
  storeName: string
  logoUrl?: string | null
  imageUrl?: string | null
}

export default function ZiziAccessGate({ storeName, logoUrl, imageUrl }: Props) {
  const button = 'w-full py-4 text-xs tracking-[0.2em] uppercase text-center transition-colors'

  return (
    <section aria-label={`Ingresar a ${storeName}`}
      className="relative min-h-screen flex items-center justify-center px-6 py-28 overflow-hidden bg-[#E3E0DA]">
      <h1 className="sr-only">{storeName}</h1>
      {imageUrl && (
        <>
          <img src={imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
        </>
      )}
      <div className="relative w-full max-w-md bg-white px-8 py-10 flex flex-col items-center gap-4 shadow-xl">
        {logoUrl
          ? <img src={logoUrl} alt={storeName} className="max-h-20 w-auto mb-4" />
          : <p className="font-display text-3xl font-light text-[var(--color-charcoal)] mb-4">{storeName}</p>}
        <Link href="/cuenta/login"
          className={`${button} bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-stone)]`}>
          Acceso minorista
        </Link>
        <Link href="/cuenta/login?tipo=mayorista"
          className={`${button} border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-white`}>
          Acceso mayorista
        </Link>
      </div>
    </section>
  )
}
