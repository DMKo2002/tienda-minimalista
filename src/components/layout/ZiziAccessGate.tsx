'use client'

// Pantalla de acceso SOLO para Zizi (pedido especial). Es igual a la de
// @creart/tienda-core/AccessGate, salvo que "Acceso minorista" lleva a
// /cuenta/login (Zizi usa price_visibility = 'logged_in': el minorista
// también tiene que ingresar para ver precios). Las demás tiendas siguen
// usando la de tienda-core, sin cambios.
import { useEffect } from 'react'
import Link from 'next/link'

interface Props {
  storeName: string
  logoUrl?: string | null
  imageUrl?: string | null
}

export default function ZiziAccessGate({ storeName, logoUrl, imageUrl }: Props) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const button = 'w-full py-4 text-xs tracking-[0.2em] uppercase text-center transition-colors'

  return (
    <div role="dialog" aria-modal="true" aria-label={`Ingresar a ${storeName}`}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#E3E0DA]">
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
    </div>
  )
}
