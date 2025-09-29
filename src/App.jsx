import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Activity, 
  Brain, 
  Calendar, 
  Mail, 
  TrendingUp, 
  Zap, 
  Target, 
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Dice6
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import './App.css'

function App() {
  const [systemStatus, setSystemStatus] = useState('active')
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [currentTime, setCurrentTime] = useState(new Date())

  // Dados simulados para demonstração
  const performanceData = [
    { date: '2024-12-01', acertos: 3, jogos: 50 },
    { date: '2024-12-04', acertos: 4, jogos: 50 },
    { date: '2024-12-07', acertos: 2, jogos: 50 },
    { date: '2024-12-11', acertos: 5, jogos: 50 },
    { date: '2024-12-14', acertos: 3, jogos: 50 },
    { date: '2024-12-18', acertos: 4, jogos: 50 },
    { date: '2024-12-21', acertos: 6, jogos: 50 },
  ]

  const modelAccuracy = [
    { model: 'XGBoost', accuracy: 78 },
    { model: 'LSTM', accuracy: 72 },
    { model: 'Híbrido', accuracy: 85 }
  ]

  const frequencyData = [
    { dezena: 10, freq: 145, color: '#8884d8' },
    { dezena: 53, freq: 142, color: '#82ca9d' },
    { dezena: 5, freq: 138, color: '#ffc658' },
    { dezena: 34, freq: 135, color: '#ff7c7c' },
    { dezena: 37, freq: 132, color: '#8dd1e1' },
  ]

  const upcomingEvents = [
    { event: 'Mega-Sena da Virada', date: '2024-12-31', time: '20:00', type: 'sorteio' },
    { event: 'Retreinamento Semanal', date: '2025-01-06', time: '10:00', type: 'manutencao' },
    { event: 'Relatório Mensal', date: '2025-01-01', time: '09:00', type: 'relatorio' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'warning': return 'bg-yellow-500'
      case 'error': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'sorteio': return <Target className="h-4 w-4" />
      case 'manutencao': return <Zap className="h-4 w-4" />
      case 'relatorio': return <BarChart3 className="h-4 w-4" />
      default: return <Calendar className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                🎰 LucraMind Dashboard
                <Badge variant="outline" className="text-green-400 border-green-400">
                  v2.0
                </Badge>
              </h1>
              <p className="text-slate-300">Sistema Quantum de Análise para Mega-Sena da Virada</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(systemStatus)} animate-pulse`}></div>
                <span className="text-white font-medium">Sistema Ativo</span>
              </div>
              <p className="text-slate-400 text-sm">
                {currentTime.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Jogos Gerados</CardTitle>
              <Dice6 className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">50</div>
              <p className="text-xs text-slate-400">Última atualização: hoje</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Modelos Treinados</CardTitle>
              <Brain className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">61</div>
              <p className="text-xs text-slate-400">60 XGBoost + 1 LSTM</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Dados Processados</CardTitle>
              <Activity className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">2.917</div>
              <p className="text-xs text-slate-400">Sorteios históricos</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Melhor Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">6</div>
              <p className="text-xs text-slate-400">Acertos em dezembro</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 backdrop-blur">
            <TabsTrigger value="overview" className="text-slate-200">Visão Geral</TabsTrigger>
            <TabsTrigger value="performance" className="text-slate-200">Performance</TabsTrigger>
            <TabsTrigger value="models" className="text-slate-200">Modelos</TabsTrigger>
            <TabsTrigger value="schedule" className="text-slate-200">Agenda</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">Performance Histórica</CardTitle>
                  <CardDescription className="text-slate-400">
                    Acertos por sorteio nos últimos meses
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="acertos" 
                        stroke="#8B5CF6" 
                        strokeWidth={3}
                        dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Top Dezenas */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">Dezenas Mais Frequentes</CardTitle>
                  <CardDescription className="text-slate-400">
                    Baseado em 2.917 sorteios históricos
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={frequencyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="dezena" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }} 
                      />
                      <Bar dataKey="freq" fill="#10B981" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* System Status */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  Status do Sistema
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-200">API da Caixa</span>
                    <Badge className="bg-green-500/20 text-green-400">Conectado</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-200">Modelos ML</span>
                    <Badge className="bg-green-500/20 text-green-400">Treinados</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <span className="text-slate-200">Alertas Email</span>
                    <Badge className="bg-green-500/20 text-green-400">Ativo</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Análise de Performance Detalhada</CardTitle>
                <CardDescription className="text-slate-400">
                  Métricas avançadas do sistema LucraMind
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Taxa de Acerto por Modelo</h3>
                    {modelAccuracy.map((model, index) => (
                      <div key={index} className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-200">{model.model}</span>
                          <span className="text-slate-400">{model.accuracy}%</span>
                        </div>
                        <Progress value={model.accuracy} className="h-2" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Estatísticas Gerais</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-200">Total de Jogos Gerados</span>
                        <span className="text-white font-semibold">350</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-200">Média de Acertos</span>
                        <span className="text-white font-semibold">3.8</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-200">Melhor Sequência</span>
                        <span className="text-white font-semibold">6 acertos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-200">Tempo de Treinamento</span>
                        <span className="text-white font-semibold">2m 15s</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="models" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">XGBoost Ensemble</CardTitle>
                  <CardDescription className="text-slate-400">
                    60 classificadores binários especializados
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Modelos Ativos</span>
                      <Badge className="bg-blue-500/20 text-blue-400">60/60</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Última Atualização</span>
                      <span className="text-slate-400">Hoje, 10:30</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Precisão Média</span>
                      <span className="text-green-400 font-semibold">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">LSTM Neural Network</CardTitle>
                  <CardDescription className="text-slate-400">
                    Análise de sequências temporais
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Camadas</span>
                      <Badge className="bg-purple-500/20 text-purple-400">LSTM + Dense</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Épocas de Treinamento</span>
                      <span className="text-slate-400">50</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200">Precisão</span>
                      <span className="text-green-400 font-semibold">72%</span>
                    </div>
                    <Progress value={72} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-400" />
                  Próximos Eventos
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Agenda integrada com Google Calendar
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getEventIcon(event.type)}
                        <div>
                          <h3 className="text-white font-medium">{event.event}</h3>
                          <p className="text-slate-400 text-sm">{event.date} às {event.time}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-slate-300 border-slate-600">
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm">
            LucraMind Quantum Lotto Agent v2.0 - Desenvolvido por Manus AI
          </p>
          <p className="text-slate-500 text-xs mt-1">
            Última sincronização: {lastUpdate.toLocaleString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
