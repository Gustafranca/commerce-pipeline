// Entity field lists for the manual ingest form.
// Mirrors MODEL_BY_DATASET in etl/etl/commerce_models.py — keep both in sync.

export type IngestEntity = {
  id: string;
  label: string;
  fields: string[];
};

export const INGEST_ENTITIES: IngestEntity[] = [
  {
    id: "categorias_produto",
    label: "Categorias de produto",
    fields: ["categoria_id", "nome_categoria", "status_categoria"],
  },
  {
    id: "clientes",
    label: "Clientes",
    fields: ["cliente_id", "tipo_cliente", "nome_razao_social", "documento", "email", "telefone", "cidade", "uf", "data_cadastro", "data_nascimento", "status_cliente"],
  },
  {
    id: "lojas",
    label: "Lojas",
    fields: ["loja_id", "nome_loja", "cidade", "uf", "regiao", "status_loja"],
  },
  {
    id: "vendedores",
    label: "Vendedores",
    fields: ["vendedor_id", "nome_vendedor", "loja_id", "data_admissao", "nivel", "status_vendedor"],
  },
  {
    id: "produtos",
    label: "Produtos",
    fields: ["produto_id", "nome_produto", "categoria_id", "marca", "custo_unitario", "preco_unitario", "status_produto"],
  },
  {
    id: "pedidos",
    label: "Pedidos",
    fields: ["pedido_id", "pedido_codigo", "cliente_id", "vendedor_id", "loja_id", "data_pedido", "canal_venda", "status_pedido", "valor_frete", "valor_desconto", "forma_pagamento_principal"],
  },
  {
    id: "itens_pedido",
    label: "Itens de pedido",
    fields: ["item_pedido_id", "pedido_id", "sequencia_item", "produto_id", "quantidade", "preco_unitario", "desconto_item"],
  },
  {
    id: "pagamentos",
    label: "Pagamentos",
    fields: ["pagamento_id", "pedido_id", "metodo_pagamento", "status_pagamento", "data_pagamento", "valor_pagamento", "adquirente"],
  },
  {
    id: "entregas",
    label: "Entregas",
    fields: ["entrega_id", "pedido_id", "transportadora", "data_postagem", "data_prevista", "data_entrega_real", "status_entrega", "modalidade_frete"],
  },
  {
    id: "estoque_movimentacoes",
    label: "Movimentações de estoque",
    fields: ["movimento_id", "produto_id", "loja_id", "data_movimento", "tipo_movimento", "quantidade_movimentada", "origem_movimento", "sistema_origem"],
  },
];
