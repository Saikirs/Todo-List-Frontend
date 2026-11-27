import { AlertTriangle, Calendar, CheckCircle2, ClipboardList, Clock, PartyPopper } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { PriorityBadge } from '../components/PriorityBadge'
import { StatCard } from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useResumo } from '../hooks/useResumo'
import { useTasks } from '../hooks/useTasks'
import { estaAtrasada, formatarPrazo } from '../utils/tasks'
import styles from '../styles/pages/DashboardPage.module.css'
const MAX_PROXIMAS = 5
function DashboardPage() {
    const { usuario } = useAuth()
    const navigate = useNavigate()
    const resumo = useResumo()
    const proximasTarefas = useTasks({ status: 'pendente', ordenarPor: 'prazo', limite: MAX_PROXIMAS})
    const carregando = resumo.carregando || proximasTarefas.carregando
    const erro = resumo.erro || proximasTarefas.erro
    function recarregar() {
        resumo.recarregar()
        proximasTarefas.recarregar()
    }
    const primeiroNome = usuario?.nome?.split(' ')[0] ?? ''
    const numeros = resumo.dado ?? { total: 0, pendentes: 0, concluidas: 0, atrasadas: 0 }
    const proximas = proximasTarefas.dado ?? []

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Olá, {primeiroNome}!</h1>
                <p className={styles.subtitle}>Aqui está um resumo das suas tarefas.</p>
            </div>
            <PageStateBoundary
                carregando={carregando}
                erro={erro}
                recarregar={recarregar}
                mensagemCarregando='Carregando seu painel...'
            >
                <div className={styles.stats}>
                    <StatCard icon={ClipboardList} label="Total" value={numeros.total} />
                    <StatCard icon={Clock} label="Pendentes" value={numeros.pendentes} tone="primary" />
                    <StatCard icon={CheckCircle2} label="Concluídas" value={numeros.concluidas} tone="success" />
                    <StatCard icon={AlertTriangle} label="Atrasadas" value={numeros.atrasadas} tone="danger"/>
                </div>
                <Card className={styles.nextsCard}>
                    <div className={styles.nextsHeader}>
                        <h2 className={styles.nextsTitle}>Próximas tarefas</h2>
                        <Link to='/tasks' className={styles.viewAll}>
                            Ver todas
                        </Link>
                    </div>
                    {proximas.length > 0 ? (
                        <ul className={styles.nextsList}>
                            {proximas.map((task) => (
                                <li key={task.id} className={styles.nextItem}>
                                    <PriorityBadge prioridade={task.prioridade} />
                                    <span className={styles.nextTitle}>{task.titulo}</span>
                                    {task.prazo ? (
                                        <span
                                            className={`${styles.nextTerm} ${estaAtrasada(task) ? styles.nextTermLate : ''}`}
                                        >
                                            {estaAtrasada(task) ? (
                                                <AlertTriangle size={14} aria-hidden='true' />
                                            ) : (
                                                <Calendar size={14} aria-hidden='true' />
                                            )}
                                            {formatarPrazo(task.prazo)}
                                        </span>
                                    ) : null}
                                </li>
                            ))}
                        </ul>
                    ) : numeros.total === 0 ? (
                        <EmptyState
                          icon={ClipboardList}
                          title='Você ainda não tem tarefas'
                          description='Crie a primeira para começar a organizar seu dia.'
                          actionLabel='Criar tarefa'
                          onAction={() => navigate ('/tasks')}
                          titleAs='h3'
                        />
                    ) : (
                        <EmptyState
                            icon={PartyPopper}
                            title='Tudo em dia!'
                            description='Nenhuma tarefa pendente no momento.'
                            titleAs='h3'
                        />
                    )}
                </Card>
            </PageStateBoundary>
        </div>
    )
}

export { DashboardPage }