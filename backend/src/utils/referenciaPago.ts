// Referencia del comprobante de pago: el ID de transacción de PayPal
// (17 letras y números) o un número de referencia de 6 a 8 dígitos.
const ID_PAYPAL = /^[A-Z0-9]{17}$/;
const NUMERO_REFERENCIA = /^\d{6,8}$/;

export const MENSAJE_REFERENCIA_INVALIDA =
  "Escribe el ID de transacción de PayPal (17 letras y números) o un número de referencia de 6 a 8 dígitos";

export function normalizarReferencia(valor: unknown): string {
  return String(valor ?? "")
    .toUpperCase()
    .replace(/[\s-]/g, "");
}

export function referenciaValida(referencia: string): boolean {
  return ID_PAYPAL.test(referencia) || NUMERO_REFERENCIA.test(referencia);
}
