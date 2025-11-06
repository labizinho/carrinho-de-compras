from pydantic import BaseModel, Field
from datetime import datetime
from uuid import UUID, uuid4
from typing import Optional


class Pedido(BaseModel):
    id_pedido: UUID = Field(default_factory=uuid4)
    produto: str
    valor_unitario: float
    quantidade: int
    data_criacao: datetime = Field(default_factory=datetime.now)
    uf: str
    id_cliente: int

    class Config:
        json_schema_extra = {
            "example": {
                "id_pedido": "fdd7933e-ce3a-4475-b29d-f239f491a0e7",
                "produto": "MONITOR",
                "valor_unitario": 600,
                "quantidade": 3,
                "data_criacao": "2024-01-01T22:26:32",
                "uf": "RO",
                "id_cliente": 12414
            }
        }


class PedidoCreate(BaseModel):
    produto: str
    valor_unitario: float
    quantidade: int
    uf: str
    id_cliente: int

    class Config:
        json_schema_extra = {
            "example": {
                "produto": "MONITOR",
                "valor_unitario": 600,
                "quantidade": 3,
                "uf": "RO",
                "id_cliente": 12414
            }
        }


class Produto(BaseModel):
    nome: str
    valor_unitario: float

    class Config:
        json_schema_extra = {
            "example": {
                "nome": "MONITOR",
                "valor_unitario": 600
            }
        }
