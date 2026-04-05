// Types for Gerenciador de Medidas

export interface Cliente {
  id_cliente: string; // UUID
  nome: string;
  contato: string;
}

export interface TipoMedida {
  id_tipo_medida: string; // UUID
  nome: string;
  descricao?: string;
}

export interface MedidaCliente {
  id_medida_cliente: string; // UUID
  id_cliente: string; // UUID (FK)
  id_tipo_medida: string; // UUID (FK)
  valor: number; // DECIMAL(6,2)
  
  // Optional join data
  clientes?: Cliente;
  tipos_medida?: TipoMedida;
}

export type CreateCliente = Omit<Cliente, 'id_cliente'>;
export type CreateTipoMedida = Omit<TipoMedida, 'id_tipo_medida'>;
export type CreateMedidaCliente = Omit<MedidaCliente, 'id_medida_cliente'>;
