import { useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/TasksPage.module.css'

const FILTROS_INICIAIS = {
    busca: '',
    status: 'todas',
    prioridade: 'todas',
    ordenarPor: 'recente'
}
const POR_PAGINA = 20

function TasksPage() {
    const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
    const [limite, setLimite] = useState(POR_PAGINA)
    const { dado: tasks, total, carregando, erro, recarregar } = useTasks({ ...filtros, limite})

    function aoMudarFiltros(patch) {
        setFiltros((atual) => ({ ...atual, ...patch }))
        setLimite(POR_PAGINA)
    }

    const temFiltroAtivo =
        filtros.busca.trim().length >= 3 ||
        filtros.status !== 'todas' ||
        filtros.prioridade !== 'todas'

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Organize suas tarefas</h1>
                <p className={styles.subtitle}>
                    Mantenha sua produtividade em dia.
                </p>
            </div>

            <Card className={styles.card}>
                <TaskForm aoSalvar={recarregar} />
            </Card>

            <Card className={styles.card}>
                <TaskFilters
                    filtros={filtros}
                    onChangeFiltros={aoMudarFiltros}
                />
            </Card>

            <PageStateBoundary
                carregando={carregando}
                erro={erro}
                recarregar={recarregar}
                mensagemCarregando="Carregando tarefas..."
            >
                <TaskList
                    tasks={tasks ?? []}
                    temFiltroAtivo={temFiltroAtivo}
                    onAlterada={recarregar}
                />
                {tasks?.length > 0 ? (
                 <div className={styles.paginacao}>
                    <span>
                        Mostrando {tasks.length} de {total} tarefas
                    </span>
                    {tasks.length < total ? (
                        <Button variant="ghost" onClick={() => setLimite((atual) => atual + POR_PAGINA)}>
                            Carregar mais
                        </Button>
                    ) : null}
                 </div>
                ) : null}

            </PageStateBoundary>
        </div>
    )
}

export { TasksPage }