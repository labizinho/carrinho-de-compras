import { useState, useEffect } from 'react'
import { ShoppingCart, Plus, Trash2, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

interface Produto {
  nome: string
  valor_unitario: number
}

interface Pedido {
  id_pedido: string
  produto: string
  valor_unitario: number
  quantidade: number
  data_criacao: string
  uf: string
  id_cliente: number
}

interface ItemCarrinho {
  produto: Produto
  quantidade: number
}

const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

function App() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([])
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [uf, setUf] = useState<string>('SP')
  const [idCliente, setIdCliente] = useState<string>('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    carregarProdutos()
    carregarPedidos()
  }, [])

  const carregarProdutos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/produtos`)
      const data = await response.json()
      setProdutos(data)
    } catch (error) {
      console.error('Erro ao carregar produtos:', error)
    }
  }

  const carregarPedidos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/pedidos`)
      const data = await response.json()
      setPedidos(data)
    } catch (error) {
      console.error('Erro ao carregar pedidos:', error)
    }
  }

  const adicionarAoCarrinho = (produto: Produto) => {
    const itemExistente = carrinho.find(item => item.produto.nome === produto.nome)
    
    if (itemExistente) {
      setCarrinho(carrinho.map(item =>
        item.produto.nome === produto.nome
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      ))
    } else {
      setCarrinho([...carrinho, { produto, quantidade: 1 }])
    }
  }

  const removerDoCarrinho = (nomeProduto: string) => {
    setCarrinho(carrinho.filter(item => item.produto.nome !== nomeProduto))
  }

  const alterarQuantidade = (nomeProduto: string, novaQuantidade: number) => {
    if (novaQuantidade <= 0) {
      removerDoCarrinho(nomeProduto)
      return
    }
    
    setCarrinho(carrinho.map(item =>
      item.produto.nome === nomeProduto
        ? { ...item, quantidade: novaQuantidade }
        : item
    ))
  }

  const calcularTotal = () => {
    return carrinho.reduce((total, item) => 
      total + (item.produto.valor_unitario * item.quantidade), 0
    )
  }

  const finalizarCompra = async () => {
    if (!idCliente || carrinho.length === 0) {
      alert('Por favor, preencha o ID do cliente e adicione produtos ao carrinho')
      return
    }

    setLoading(true)
    
    try {
      for (const item of carrinho) {
        const pedidoData = {
          produto: item.produto.nome,
          valor_unitario: item.produto.valor_unitario,
          quantidade: item.quantidade,
          uf: uf,
          id_cliente: parseInt(idCliente)
        }

        await fetch(`${API_URL}/api/pedidos`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(pedidoData)
        })
      }

      setCarrinho([])
      setIdCliente('')
      await carregarPedidos()
      alert('Pedidos criados com sucesso!')
    } catch (error) {
      console.error('Erro ao criar pedidos:', error)
      alert('Erro ao criar pedidos')
    } finally {
      setLoading(false)
    }
  }

  const formatarData = (dataString: string) => {
    const data = new Date(dataString)
    return data.toLocaleString('pt-BR')
  }

  const formatarMoeda = (valor: number) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-6">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <ShoppingCart className="w-10 h-10 text-indigo-600" />
            Carrinho de Compras
          </h1>
          <p className="text-gray-600">E-commerce Experimental</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Produtos Disponíveis
                </CardTitle>
                <CardDescription>Selecione os produtos para adicionar ao carrinho</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {produtos.map((produto) => (
                    <Card key={produto.nome} className="border-2 hover:border-indigo-300 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">{produto.nome}</h3>
                            <p className="text-2xl font-bold text-indigo-600">
                              {formatarMoeda(produto.valor_unitario)}
                            </p>
                          </div>
                        </div>
                        <Button 
                          onClick={() => adicionarAoCarrinho(produto)}
                          className="w-full"
                          size="sm"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Adicionar
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pedidos Realizados</CardTitle>
                <CardDescription>Histórico de pedidos do e-commerce</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {pedidos.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Nenhum pedido realizado ainda</p>
                  ) : (
                    pedidos.map((pedido) => (
                      <Card key={pedido.id_pedido} className="border">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{pedido.produto}</span>
                                <Badge variant="secondary">x{pedido.quantidade}</Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                Cliente: {pedido.id_cliente} | UF: {pedido.uf}
                              </p>
                              <p className="text-xs text-gray-500">
                                {formatarData(pedido.data_criacao)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-indigo-600">
                                {formatarMoeda(pedido.valor_unitario * pedido.quantidade)}
                              </p>
                              <p className="text-xs text-gray-500">
                                {formatarMoeda(pedido.valor_unitario)}/un
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Seu Carrinho
                </CardTitle>
                <CardDescription>
                  {carrinho.length === 0 ? 'Carrinho vazio' : `${carrinho.length} item(ns)`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {carrinho.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Adicione produtos ao carrinho
                  </p>
                ) : (
                  <>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {carrinho.map((item) => (
                        <Card key={item.produto.nome} className="border">
                          <CardContent className="p-3">
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-medium">{item.produto.nome}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removerDoCarrinho(item.produto.nome)}
                                className="h-6 w-6 p-0"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </Button>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => alterarQuantidade(item.produto.nome, item.quantidade - 1)}
                                  className="h-7 w-7 p-0"
                                >
                                  -
                                </Button>
                                <span className="w-8 text-center font-semibold">
                                  {item.quantidade}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => alterarQuantidade(item.produto.nome, item.quantidade + 1)}
                                  className="h-7 w-7 p-0"
                                >
                                  +
                                </Button>
                              </div>
                              <span className="font-bold text-indigo-600">
                                {formatarMoeda(item.produto.valor_unitario * item.quantidade)}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <div className="border-t pt-4 space-y-4">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-indigo-600">{formatarMoeda(calcularTotal())}</span>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="id_cliente">ID do Cliente</Label>
                          <Input
                            id="id_cliente"
                            type="number"
                            placeholder="Ex: 12345"
                            value={idCliente}
                            onChange={(e) => setIdCliente(e.target.value)}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="uf">Estado (UF)</Label>
                          <Select value={uf} onValueChange={setUf}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {UFS.map((estado) => (
                                <SelectItem key={estado} value={estado}>
                                  {estado}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button
                        onClick={finalizarCompra}
                        disabled={loading || !idCliente || carrinho.length === 0}
                        className="w-full"
                        size="lg"
                      >
                        {loading ? 'Processando...' : 'Finalizar Compra'}
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
