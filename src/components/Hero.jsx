import { Box, Typography, Button, Container, Stack, Grid, Chip, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);

const coreSkills = ['React.js', 'JavaScript', 'Redux', 'Python', 'FastAPI', 'Material UI'];
const profileStats = [
  { value: '2+', label: 'Years building web products' },
  { value: '25+', label: 'Reusable UI components' },
  { value: '30%', label: 'Faster workflow execution' },
  { value: '20+', label: 'Product enhancements' },
];

export default function Hero() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      id="hero"
      sx={{
        minHeight: { md: 'calc(100vh - 72px)' },
        py: { xs: 7, sm: 9, md: 8 },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: isDark
          ? 'linear-gradient(145deg, #090D1A 0%, #0E1324 58%, #11162A 100%)'
          : 'linear-gradient(145deg, #FFFFFF 0%, #F8F9FF 55%, #EEF2FF 100%)',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 360, md: 620 },
          height: { xs: 360, md: 620 },
          borderRadius: '50%',
          top: { xs: -180, md: -310 },
          right: { xs: -170, md: -160 },
          background: isDark
            ? 'radial-gradient(circle, rgba(124,58,237,0.22), transparent 68%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.17), transparent 68%)',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: isDark ? 0.28 : 0.42,
          backgroundImage: `radial-gradient(${isDark ? 'rgba(167,139,250,0.22)' : 'rgba(79,70,229,0.15)'} 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
          maskImage: 'linear-gradient(to right, black, transparent 68%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <MotionBox initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
              <Chip
                icon={<CheckCircleRoundedIcon />}
                label="Open to software engineering opportunities"
                size="small"
                sx={{
                  mb: 2.5,
                  px: 0.5,
                  color: isDark ? '#C4B5FD' : '#3730A3',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(167,139,250,0.25)' : 'rgba(79,70,229,0.18)',
                  bgcolor: isDark ? 'rgba(167,139,250,0.08)' : 'rgba(79,70,229,0.06)',
                  '& .MuiChip-icon': { color: '#10B981' },
                }}
              />

              <MotionTypography
                variant="h1"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                sx={{ fontSize: { xs: '2.65rem', sm: '3.6rem', md: '4.55rem' }, lineHeight: 1.02, mb: 2 }}
              >
                Khushali
                <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>Dudhabade.</Box>
              </MotionTypography>

              <MotionTypography
                variant="h5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                sx={{
                  maxWidth: 700,
                  mb: 2.25,
                  fontWeight: 650,
                  lineHeight: 1.35,
                  color: isDark ? '#D8DDEA' : '#344054',
                  fontSize: { xs: '1.16rem', sm: '1.35rem', md: '1.55rem' },
                }}
              >
                React.js Developer · Full-Stack Development · Python & FastAPI
              </MotionTypography>

              <MotionTypography
                color="text.secondary"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                sx={{ maxWidth: 650, mb: 3.5, fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.8 }}
              >
                Software Engineer with 2+ years of experience building responsive web applications,
                enterprise workflow interfaces, and REST API integrations. I turn complex product
                requirements into clear, reliable experiences with React.js, Redux, Python, and FastAPI.
              </MotionTypography>

              <MotionBox initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 3 }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardRoundedIcon />}
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    sx={{ px: 3, background: 'linear-gradient(135deg, #4F46E5, #7C3AED)', boxShadow: '0 10px 25px rgba(79,70,229,0.24)' }}
                  >
                    Explore my work
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<DownloadRoundedIcon />}
                    href="/resume.pdf"
                    download="Khushali_Dudhabade_Resume.pdf"
                    sx={{ px: 3, borderColor: 'divider', color: 'text.primary', bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#fff' }}
                  >
                    Download resume
                  </Button>
                </Stack>
                <Stack direction="row" spacing={0.75} color="text.secondary" sx={{ alignItems: 'center' }}>
                  <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
                  <Typography variant="body2">Pune, Maharashtra · Available for on-site and remote roles</Typography>
                </Stack>
              </MotionBox>
            </MotionBox>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <MotionBox initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}>
              <Paper
                elevation={0}
                sx={{
                  position: 'relative',
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(167,139,250,0.22)' : '#E1E5F2',
                  bgcolor: isDark ? 'rgba(17,24,39,0.82)' : 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: isDark ? '0 28px 70px rgba(0,0,0,0.32)' : '0 28px 70px rgba(42,51,89,0.13)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'inherit',
                    padding: '1px',
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.45), transparent 45%, rgba(124,58,237,0.2))',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    pointerEvents: 'none',
                  },
                }}
              >
                <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 62,
                      height: 62,
                      display: 'grid',
                      placeItems: 'center',
                      borderRadius: 3,
                      color: '#fff',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                      boxShadow: '0 12px 24px rgba(79,70,229,0.25)',
                    }}
                  >
                    KD
                  </Box>
                  <Box>
                    <Typography variant="h6">Software Engineer</Typography>
                    <Typography color="text.secondary" variant="body2">Hyperminds Tech Private Limited</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={1.25} sx={{ mb: 3 }}>
                  {profileStats.map((stat) => (
                    <Grid size={6} key={stat.label}>
                      <Box sx={{ p: 1.6, height: '100%', borderRadius: 2.5, bgcolor: isDark ? 'rgba(255,255,255,0.035)' : '#F7F8FC', border: '1px solid', borderColor: 'divider' }}>
                        <Typography sx={{ fontSize: '1.3rem', color: 'primary.main', fontWeight: 800 }}>{stat.value}</Typography>
                        <Typography color="text.secondary" sx={{ fontSize: '0.72rem', lineHeight: 1.35 }}>{stat.label}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1.4 }}>Core toolkit</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1 }}>
                  {coreSkills.map((skill) => (
                    <Chip key={skill} label={skill} size="small" sx={{ bgcolor: isDark ? 'rgba(167,139,250,0.09)' : 'rgba(79,70,229,0.06)', border: '1px solid', borderColor: isDark ? 'rgba(167,139,250,0.18)' : 'rgba(79,70,229,0.12)' }} />
                  ))}
                </Box>
              </Paper>
            </MotionBox>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
