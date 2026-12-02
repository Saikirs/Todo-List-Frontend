/**sessão de rotas publicas */
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RouteErrorBoundary";
import { LandingPage } from "../pages/LandingPage";
import { About } from "../pages/About"; 
import { LoginPage } from "../pages/LoginPage";
import { CadastroPage } from "../pages/Cadastro";
import { NotFoundPage } from "../pages/NotFoundPage";
import { RecuperarSenhaPage } from "../pages/RecuperarSenhaPage";
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage';
import { AuthenticatedLayout } from "../components/AuthenticatedLayout";
import { RequireAuth } from "./guards/RequireAuth";


/**sessão de rotas privadas */
import { DashboardPage } from "../pages/DashboardPage";
import { TasksPage } from "../pages/TasksPage";
import { AnalyticsPage } from "../pages/AnalyticsPage";

/**codigo de configuração de rotas */

const routeConfig = [
    {
      element: <PublicLayout />,
      errorElement: <RouteErrorBoundary />,
      children:[
        /**espaço destinado a implementação das rotas publicas*/
        {path: '/', element: <LandingPage/>},
        {path: '/login', element: <LoginPage/>},
        {path: '/cadastro', element: <CadastroPage/>},
        {path: '/recuperar-senha', element: <RecuperarSenhaPage/>},
        {path: '/redefinir-senha', element: <RedefinirSenhaPage />},
        {path: '/about', element: <About/>},
        {path: '*', element: <NotFoundPage/>},
      ],
    },
    {
      element:<RequireAuth />,
      errorElement: <RouteErrorBoundary />,
      children:[
        {
          element: <AuthenticatedLayout />,
          children: [
            { path: '/dashboard', element: <DashboardPage /> },
            { path: '/tasks', element: <TasksPage /> },
            { path: '/analytics', element: <AnalyticsPage /> },
          ],
        },
      ],
    },
    

]
export {routeConfig}