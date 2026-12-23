import RegistroPage from '@creart/tienda-core/RegistroPage'
import { TENANT_ID } from '@/lib/supabase-server'
import { DM_Sans } from 'next/font/google'

// Negrita real (700) solo para el bloque de Zizi: el CSS global del template
// carga DM Sans hasta 500, y no se toca para no afectar a otras tiendas.
const dmSansBold = DM_Sans({ subsets: ['latin'], weight: '700', display: 'swap' })

// Pedido especial de Zizi (zizi-bb.com), SOLO para esa tienda:
// debajo del formulario de alta, la leyenda "Si no tenés CUIT pero sí
// Showroom" con un botón que abre el chat de WhatsApp.
// Cualquier otro tenant de este template ve la página de siempre, sin cambios.
const ZIZI_TENANT_ID = '52a8e80e-e863-45cd-9a02-41f492da64ad'
const ZIZI_WHATSAPP_URL = 'https://wa.me/5491154972697'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ upgrade?: string }>
}) {
  const params = await searchParams
  const isUpgrade = params?.upgrade === '1'
  const isZizi = (await TENANT_ID()) === ZIZI_TENANT_ID

  if (!isZizi || isUpgrade) {
    return <RegistroPage searchParams={Promise.resolve(params)} />
  }

  // Zizi: se quita el alto de pantalla completa del formulario para que el
  // bloque quede pegado debajo de "¿Ya tenés cuenta? Iniciar sesión".
  return (
    <div className="min-h-screen bg-[var(--color-bg)] [&>div:first-child]:min-h-0 [&>div:first-child]:pb-0">
      <RegistroPage searchParams={Promise.resolve(params)} />

      <div className="flex justify-center px-4 pt-10 pb-16">
        <div className="w-full max-w-md text-center">
          <p className={`${dmSansBold.className} text-sm text-[var(--color-charcoal)] mb-4`}>
            Si no tenés CUIT pero sí Showroom
          </p>
          <a
            href={ZIZI_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${dmSansBold.className} block w-full py-3.5 border border-[var(--color-charcoal)] bg-transparent text-[var(--color-charcoal)] text-[11px] tracking-[0.2em] uppercase hover:bg-[var(--color-charcoal)] hover:text-white transition-colors`}
          >
            Hacé click acá
          </a>
        </div>
      </div>
    </div>
  )
}
