import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function WorkspacePageHeader({ headingId, title, description, icon, actionsRef }) {
  return <header className="admin-topbar">
    <svg className="admin-page-header__art" aria-hidden="true" focusable="false"
      viewBox="0 0 400 140" preserveAspectRatio="xMaxYMid meet">
      <ellipse cx="280" cy="75" rx="108" ry="61" fill="currentColor" opacity=".14" />
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path opacity=".45" d="M41 138C62 65 130 26 195 45M87 139c17-48 55-76 93-77" />
        <path d="M236 74h108c-6 25-25 41-54 41s-48-16-54-41Zm38 41v7h32v-7" />
        <path d="M242 74c3-9 10-13 18-12 5-9 13-13 21-10 6-8 15-9 22-4 7-2 15 2 18 9 9 1 15 7 17 17" />
        <path d="m310 44 65-25m-58 31 63-21" />
        <path opacity=".6" d="M231 34v12m-6-6h12m119 50v10m-5-5h10" />
      </g>
    </svg>
    <Box className="admin-page-header">
      <div className="admin-page-header__copy">
        <div className="admin-page-header__title">
          <Typography component="h1" variant="inherit" id={headingId}>{title}</Typography>
          <span className="admin-page-header__icon" aria-hidden="true">{icon}</span>
        </div>
        {description && <Typography component="p" variant="inherit">{description}</Typography>}
      </div>
      {actionsRef && <Box className="admin-page-header__actions" ref={actionsRef} />}
    </Box>
  </header>;
}
