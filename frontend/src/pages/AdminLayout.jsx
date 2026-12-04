import { useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import WorkspacePageHeader from '../components/WorkspacePageHeader';
import WorkspaceLayout from '../components/WorkspaceLayout';
import { useWorkspacePrefetch } from '../hooks/useWorkspacePrefetch';
import { adminSections } from '../routes/adminSections';
import { adminTheme } from '../theme';
import '../styles/admin.css';
import '../styles/meal-overview.css';

export default function AdminLayout() {
  useWorkspacePrefetch('admin');
  const [params] = useSearchParams();
  const { id, label, description, icon } = adminSections.find(item => item.id === params.get('section')) ?? adminSections[0];
  const main = useRef(null);
  const [actions, setActions] = useState(null);

  useLayoutEffect(() => {
    if (getComputedStyle(main.current).overflowY === 'auto') main.current.scrollTop = 0;
    else window.scrollTo(0, 0);
  }, [id]);

  return (
    <ThemeProvider theme={adminTheme}>
      <WorkspaceLayout area="admin" items={adminSections} activeId={id}>
        <Box component="section" className="admin-main" ref={main} data-section={id} aria-labelledby="admin-heading">
          <WorkspacePageHeader headingId="admin-heading" title={label} description={description} icon={icon} actionsRef={setActions} />
          <div className="admin-content">
            <Outlet context={{ activeId: id, actions }} />
          </div>
        </Box>
      </WorkspaceLayout>
    </ThemeProvider>
  );
}
