from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from datetime import datetime
from uuid import UUID

from app.models import Pedido, PedidoCreate, Produto

app = FastAPI(title="Carrinho de Compras API", version="1.0.0")

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

pedidos_db: List[Pedido] = []

produtos_disponiveis = [
    Produto(nome="MONITOR", valor_unitario=600),
    Produto(nome="NOTEBOOK", valor_unitario=1500),
    Produto(nome="GELADEIRA", valor_unitario=2000),
    Produto(nome="HOMETHEATER", valor_unitario=500),
    Produto(nome="CELULAR", valor_unitario=1000),
    Produto(nome="TABLET", valor_unitario=1100),
    Produto(nome="SOUNDBAR", valor_unitario=900),
]

@app.get("/healthz")
async def healthz():
    return {"status": "ok"}

@app.get("/api/produtos", response_model=List[Produto])
async def listar_produtos():
    return produtos_disponiveis

@app.get("/api/pedidos", response_model=List[Pedido])
async def listar_pedidos():
    return pedidos_db

@app.get("/api/pedidos/{pedido_id}", response_model=Pedido)
async def obter_pedido(pedido_id: UUID):
    for pedido in pedidos_db:
        if pedido.id_pedido == pedido_id:
            return pedido
    raise HTTPException(status_code=404, detail="Pedido não encontrado")

@app.post("/api/pedidos", response_model=Pedido, status_code=201)
async def criar_pedido(pedido_data: PedidoCreate):
    pedido = Pedido(
        produto=pedido_data.produto,
        valor_unitario=pedido_data.valor_unitario,
        quantidade=pedido_data.quantidade,
        uf=pedido_data.uf,
        id_cliente=pedido_data.id_cliente,
        data_criacao=datetime.now()
    )
    pedidos_db.append(pedido)
    return pedido

@app.delete("/api/pedidos/{pedido_id}")
async def deletar_pedido(pedido_id: UUID):
    for i, pedido in enumerate(pedidos_db):
        if pedido.id_pedido == pedido_id:
            pedidos_db.pop(i)
            return {"message": "Pedido deletado com sucesso"}
    raise HTTPException(status_code=404, detail="Pedido não encontrado")

@app.delete("/api/pedidos")
async def limpar_pedidos():
    pedidos_db.clear()
    return {"message": "Todos os pedidos foram removidos"}
