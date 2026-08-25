import { useCallback, useState } from 'react'
import { reservationGateway } from '../lib/reservations'
import { digitsOnly } from '../lib/format'
import type {
  ReservationErrors,
  ReservationInput,
  ReservationReceipt,
  SubmitState,
} from '../types'

/** Campos que vive el formulario. El producto lo controla el catálogo. */
type FormValues = Omit<ReservationInput, 'productId'>

const emptyForm: FormValues = {
  quantity: 1,
  fullName: '',
  whatsapp: '',
  city: '',
  notes: '',
}

/** Validación mínima del lado del cliente. El backend deberá repetirla. */
const validate = (values: ReservationInput): ReservationErrors => {
  const errors: ReservationErrors = {}

  if (values.fullName.trim().length < 3) {
    errors.fullName = 'Escribe tu nombre completo.'
  }
  if (digitsOnly(values.whatsapp).length !== 10) {
    errors.whatsapp = 'El WhatsApp debe tener 10 dígitos.'
  }
  if (values.city.trim().length < 3) {
    errors.city = 'Dinos a qué ciudad va el pedido.'
  }
  if (!Number.isInteger(values.quantity) || values.quantity < 1 || values.quantity > 24) {
    errors.quantity = 'La cantidad va de 1 a 24 unidades.'
  }
  if (!values.productId) {
    errors.productId = 'Elige un producto.'
  }

  return errors
}

interface UseReservationFormOptions {
  /** Producto seleccionado en el catálogo. Lo controla el componente padre. */
  productId: string
}

export const useReservationForm = ({ productId }: UseReservationFormOptions) => {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<ReservationErrors>({})
  const [state, setState] = useState<SubmitState>('idle')
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null)

  const setField = useCallback(<K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }, [])

  const reset = useCallback(() => {
    setValues(emptyForm)
    setErrors({})
    setReceipt(null)
    setState('idle')
  }, [])

  const submit = useCallback(async () => {
    const input: ReservationInput = {
      ...values,
      productId,
      fullName: values.fullName.trim(),
      whatsapp: digitsOnly(values.whatsapp),
      city: values.city.trim(),
      notes: values.notes.trim(),
    }

    const nextErrors = validate(input)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setState('submitting')
    try {
      const result = await reservationGateway.submit(input)
      setReceipt(result)
      setState('success')
    } catch {
      setState('error')
    }
  }, [values, productId])

  return { values, errors, state, receipt, setField, submit, reset }
}
