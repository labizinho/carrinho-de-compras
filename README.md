# Carrinho de Compras - E-commerce Experimental

Aplicação fullstack experimental de carrinho de compras para e-commerce fictício, desenvolvida para demonstrar a integração entre frontend React e backend FastAPI.

## Estrutura do Projeto

```
carrinho-de-compras/
├── backend/          # API FastAPI
│   ├── app/
│   │   ├── main.py   # Endpoints da API
│   │   └── models.py # Modelos de dados
│   └── pyproject.toml
├── frontend/         # Interface React
│   ├── src/
│   │   ├── App.tsx   # Componente principal
│   │   └── ...
│   └── package.json
└── README.md
```

## Funcionalidades

### Backend (FastAPI)
- API RESTful com endpoints para gerenciamento de pedidos
- Armazenamento em memória (dados perdidos ao reiniciar)
- Catálogo de produtos pré-configurado
- CORS habilitado para desenvolvimento

### Frontend (React + TypeScript)
- Interface moderna com Tailwind CSS
- Catálogo de produtos disponíveis
- Carrinho de compras interativo
- Histórico de pedidos em tempo real
- Seleção de estado (UF) e ID do cliente

## Estrutura de Dados

### Pedido
| Atributo | Tipo | Descrição |
|----------|------|-----------|
| id_pedido | UUID | Identificador único do pedido |
| produto | string | Nome do produto |
| valor_unitario | float | Valor unitário do produto |
| quantidade | int | Quantidade do produto |
| data_criacao | datetime | Data e hora da criação |
| uf | string | Sigla do estado brasileiro |
| id_cliente | int | Identificador do cliente |

### Produtos Disponíveis
- MONITOR - R$ 600,00
- NOTEBOOK - R$ 1.500,00
- GELADEIRA - R$ 2.000,00
- HOMETHEATER - R$ 500,00
- CELULAR - R$ 1.000,00
- TABLET - R$ 1.100,00
- SOUNDBAR - R$ 900,00

## Requisitos

### Backend
- Python 3.12+
- Poetry

### Frontend
- Node.js 18+
- npm

## Instalação e Execução

### 1. Backend

```bash
cd backend

# Instalar dependências (já configurado pelo Poetry)
poetry install

# Iniciar servidor de desenvolvimento
poetry run fastapi dev app/main.py
```

O backend estará disponível em `http://localhost:8000`

Documentação da API: `http://localhost:8000/docs`

### 2. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## API Endpoints

### Produtos
- `GET /api/produtos` - Lista todos os produtos disponíveis

### Pedidos
- `GET /api/pedidos` - Lista todos os pedidos
- `GET /api/pedidos/{pedido_id}` - Obtém um pedido específico
- `POST /api/pedidos` - Cria um novo pedido
- `DELETE /api/pedidos/{pedido_id}` - Remove um pedido
- `DELETE /api/pedidos` - Remove todos os pedidos

### Health Check
- `GET /healthz` - Verifica status da API

## Uso da Aplicação

1. Acesse o frontend em `http://localhost:5173`
2. Navegue pelos produtos disponíveis
3. Clique em "Adicionar" para incluir produtos no carrinho
4. Ajuste as quantidades usando os botões + e -
5. Preencha o ID do Cliente e selecione o Estado (UF)
6. Clique em "Finalizar Compra" para criar os pedidos
7. Visualize o histórico de pedidos na seção "Pedidos Realizados"

## Exemplo de Requisição

### Criar Pedido

```bash
curl -X POST http://localhost:8000/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{
    "produto": "MONITOR",
    "valor_unitario": 600,
    "quantidade": 2,
    "uf": "SP",
    "id_cliente": 12345
  }'
```

### Resposta

```json
{
  "id_pedido": "fdd7933e-ce3a-4475-b29d-f239f491a0e7",
  "produto": "MONITOR",
  "valor_unitario": 600.0,
  "quantidade": 2,
  "data_criacao": "2024-01-01T22:26:32",
  "uf": "SP",
  "id_cliente": 12345
}
```

## Tecnologias Utilizadas

### Backend
- FastAPI - Framework web moderno e rápido
- Pydantic - Validação de dados
- Uvicorn - Servidor ASGI

### Frontend
- React 18 - Biblioteca para interfaces
- TypeScript - Tipagem estática
- Vite - Build tool e dev server
- Tailwind CSS - Framework CSS utilitário
- shadcn/ui - Componentes UI
- Lucide React - Ícones

## Observações

- Esta é uma aplicação experimental para fins de aprendizado
- Os dados são armazenados em memória e serão perdidos ao reiniciar o backend
- Não há autenticação ou autorização implementada
- Não há validação de estoque ou limites de quantidade
- Para uso em produção, seria necessário implementar banco de dados persistente, autenticação, validações adicionais e testes

## Autor

Desenvolvido como primeira aplicação experimental no Devin.
