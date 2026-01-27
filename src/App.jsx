import { RouterProvider } from 'react-router-dom';

// project imports
import router from 'routes';
import ThemeCustomization from 'themes';

import ScrollTop from 'components/ScrollTop';
import { ModalProvider, useModal } from "./modal_sytems/DynamicModal";

// ==============================|| APP - THEME, ROUTER, LOCAL ||============================== //

export default function App() {
  return (
    <ThemeCustomization>
      <ScrollTop>
        <ModalProvider>
          <RouterProvider router={router} />
        </ModalProvider>
      </ScrollTop>
    </ThemeCustomization>
  );
}
