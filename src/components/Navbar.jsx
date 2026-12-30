import { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Impact', 'Contact'];

export default function Navbar({ mode, toggleTheme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isDark = mode === 'dark';

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: 'blur(18px)',
          backgroundColor: isDark ? 'rgba(9,13,26,0.84)' : 'rgba(255,255,255,0.88)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          boxShadow: isDark ? '0 8px 30px rgba(0,0,0,0.18)' : '0 8px 30px rgba(16,24,40,0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 66, md: 72 }, justifyContent: 'space-between' }}>
            <Box
              component="button"
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Go to top"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                border: 0,
                bgcolor: 'transparent',
                color: 'text.primary',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 2.5,
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  letterSpacing: '-0.02em',
                  background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                  boxShadow: '0 7px 18px rgba(79,70,229,0.24)',
                }}
              >
                KD
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography sx={{ fontWeight: 750, fontSize: '0.9rem', lineHeight: 1.2 }}>
                  Khushali Dudhabade
                </Typography>
                <Typography color="text.secondary" sx={{ fontSize: '0.68rem', lineHeight: 1.35 }}>
                  React.js · Python · FastAPI
                </Typography>
              </Box>
            </Box>

            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.25, alignItems: 'center' }}>
                {navItems.slice(0, -1).map((item) => {
                  const isActive = activeSection === item.toLowerCase();
                  return (
                    <Button
                      key={item}
                      onClick={() => scrollTo(item)}
                      size="small"
                      aria-current={isActive ? 'page' : undefined}
                      sx={{
                        color: isActive ? 'primary.main' : 'text.secondary',
                        bgcolor: isActive ? (isDark ? 'rgba(167,139,250,0.11)' : 'rgba(79,70,229,0.07)') : 'transparent',
                        minHeight: 36,
                        px: 1.35,
                        '&:hover': { color: 'primary.main', bgcolor: isDark ? 'rgba(167,139,250,0.09)' : 'rgba(79,70,229,0.06)' },
                      }}
                    >
                      {item}
                    </Button>
                  );
                })}
                <IconButton
                  onClick={toggleTheme}
                  aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                  sx={{ ml: 0.75, color: 'text.secondary', border: '1px solid', borderColor: 'divider' }}
                >
                  {isDark ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
                </IconButton>
                <Button
                  variant="contained"
                  endIcon={<ArrowOutwardRoundedIcon fontSize="small" />}
                  onClick={() => scrollTo('Contact')}
                  sx={{ ml: 1.25 }}
                >
                  Let’s talk
                </Button>
              </Box>
            )}

            {isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                <IconButton onClick={toggleTheme} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`} sx={{ color: 'text.secondary' }}>
                  {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
                </IconButton>
                <IconButton onClick={() => setDrawerOpen(true)} aria-label="Open navigation menu" sx={{ color: 'text.primary' }}>
                  <MenuRoundedIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, p: 2 }} role="navigation" aria-label="Mobile navigation">
          <Typography sx={{ p: 2, pb: 1, fontWeight: 750 }}>Navigation</Typography>
          <List>
            {navItems.map((item) => (
              <ListItem key={item} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  selected={activeSection === item.toLowerCase()}
                  onClick={() => scrollTo(item)}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemText primary={item} primaryTypographyProps={{ fontWeight: 600 }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Toolbar sx={{ minHeight: { xs: '66px !important', md: '72px !important' } }} />
    </>
  );
}
