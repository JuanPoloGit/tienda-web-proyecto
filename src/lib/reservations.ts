import type { ReservationInput, ReservationReceipt } from '../types'

/**
 * Punto de cambio del proyecto.
 *
 * Hoy la reserva no sale del navegador (MockGateway): sirve para maquetar y
 * para probar el flujo completo. Cuando exista backend, se implementa
 * `ReservationGateway` contra el endpoint real y se cambia UNA línea abajo.
 * Ningún componente se entera.
 *
 * Opciones para la v2, de menor a mayor esfuerzo:
 *   1. Formspree / Google Apps Script -> llega la reserva al correo o a una hoja.
 *   2. Endpoint propio (FastAPI / Supabase) -> ahí sí se puede analizar demanda.
 */
export interface ReservationGateway {
  submit(input: ReservationInput): Promise<ReservationReceipt>
}

const RESERVATION_PREFIX = 'RSV'

const buildCode = (): string => {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  const stamp = Date.now().toString(36).slice(-3).toUpperCase()
  return `${RESERVATION_PREFIX}-${stamp}${random}`
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

class MockReservationGateway implements ReservationGateway {
  async submit(input: ReservationInput): Promise<ReservationReceipt> {
    await wait(700)
    const receipt: ReservationReceipt = {
      code: buildCode(),
      createdAt: new Date().toISOString(),
      input,
    }
    // Queda en consola para poder verificar el payload durante la demo.
    console.info('[reserva] payload que iría al backend:', receipt)
    return receipt
  }
}

export const reservationGateway: ReservationGateway = new MockReservationGateway()
