// Table metadata for the Browse and Staged pages.
// Mirrors BROWSE_TABLES in backend/main.py — keep both in sync.

export const BROWSE_ENTITIES: string[] = [
  "pedidos",
  "itens_pedido",
  "clientes",
  "produtos",
  "categorias_produto",
  "lojas",
  "vendedores",
  "pagamentos",
  "entregas",
  "estoque_movimentacoes",
];

export const BROWSE_PK: Record<string, string> = {
  pedidos: "pedido_id",
  itens_pedido: "item_pedido_id",
  clientes: "cliente_id",
  produtos: "produto_id",
  categorias_produto: "categoria_id",
  lojas: "loja_id",
  vendedores: "vendedor_id",
  pagamentos: "pagamento_id",
  entregas: "entrega_id",
  estoque_movimentacoes: "movimento_id",
};

/** Entities accepted by staging (same set as the ingest API). */
export const STAGED_ENTITY_OPTIONS: string[] = [...BROWSE_ENTITIES];
