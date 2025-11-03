export interface Cliente {
  _id?: string;
  rut: string;
  nombre: string;
  fechaRegistro?: string;
  tipoCliente: 'Persona' | 'Empresa' | 'Multiempresa';
  estado: 'Activo' | 'Inactivo';
}
