import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import { Modal } from '@mui/material';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

// render - color
const Color = Loadable(lazy(() => import('pages/component-overview/color')));
const Typography = Loadable(lazy(() => import('pages/component-overview/typography')));
const Shadow = Loadable(lazy(() => import('pages/component-overview/shadows')));

// render - sample page
const SamplePage = Loadable(lazy(() => import('pages/extra-pages/sample-page')));
const RegisterProperty = Loadable(lazy(() => import('pages/properties/register-property')));
const Properties = Loadable(lazy(() => import('pages/properties/properties')));
const Modals = Loadable(lazy(() => import('../modal_sytems/models')));
const Plans = Loadable(
  lazy(() =>
    import('../pages/plans/plans').then((module) => ({
      default: module.Plans
    }))
  )
);


// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'typography',
      element: <Typography />
    },
    {
      path: 'color',
      element: <Color />
    },
    {
      path: 'shadow',
      element: <Shadow />
    },
    {
      path: 'sample-page',
      element: <SamplePage />
    },
    {
      path: 'modals',
      element: <Modals />
    },
    {
      path: 'register-property',
      element : <RegisterProperty />
    },
    {
      path: 'properties',
      element : <Properties />
    },
    {
      path: 'plans',
      element : <Plans />
    }
  ]
};

export default MainRoutes;
