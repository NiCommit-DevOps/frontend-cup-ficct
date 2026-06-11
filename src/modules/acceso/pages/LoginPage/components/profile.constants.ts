export type TipoCuenta = 'estudiante' | 'docente' | 'administrativo'

/** Etiqueta de la barra de la tarjeta (mayúsculas) y del encabezado del formulario. */
export const TIPO_LABELS: Record<TipoCuenta, { card: string; form: string }> = {
  estudiante: { card: 'ESTUDIANTE', form: 'Estudiantes' },
  docente: { card: 'DOCENTE', form: 'Docentes' },
  administrativo: { card: 'ADMINISTRATIVO', form: 'Administrativos' },
}
