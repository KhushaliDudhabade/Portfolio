import { Box, Typography, Container, Paper, Chip, Stack, Grid, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const MotionBox = motion.create(Box);

const responsibilities = [
  'Developed 25+ reusable and responsive UI components using React.js, Redux, and Material UI, improving consistency and frontend delivery efficiency.',
  'Contributed to a full-stack React.js and Python (FastAPI) CRM platform covering sales pipelines, customer support, marketing automation, and business operations.',
  'Designed React Flow workflow automation interfaces and supported FastAPI REST APIs for configurable triggers, conditional logic, automated actions, and scheduled workflows.',
  'Integrated Microsoft Graph, Gmail APIs, Google Calendar, and AWS SES for email communication, campaign delivery, and meeting scheduling.',
  'Troubleshot production issues and optimized ETL workflows, reducing execution time by 30% while delivering 20+ client-requested enhancements.',
];

const technologies = ['React.js', 'Redux', 'React Flow', 'Material UI', 'Python', 'FastAPI', 'REST APIs'];

export default function Experience() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box id="experience" className={isDark ? 'bg-grid' : undefined} sx={{ py: { xs: 7, md: 11 }, background: isDark ? '#090D1A' : '#F7F8FC' }}>
      <Container maxWidth="lg">
        <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <Typography variant="overline" sx={{ display: 'block', letterSpacing: 2.4, fontWeight: 750, color: 'primary.main' }}>Professional experience</Typography>
          <Typography variant="h3" sx={{ mt: 0.5, mb: 1.5, fontSize: { xs: '2rem', md: '2.65rem' } }}>Building enterprise products that teams rely on.</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 650, mb: 5, lineHeight: 1.75 }}>
            Hands-on product engineering across CRM, workflow automation, ETL integrations, and production support.
          </Typography>

          <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: isDark ? 'rgba(17,24,39,0.72)' : '#FFFFFF', boxShadow: isDark ? 'none' : '0 20px 55px rgba(16,24,40,0.07)', position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', inset: '0 auto 0 0', width: 4, background: 'linear-gradient(180deg, #4F46E5, #7C3AED)' }} />
            <Grid container spacing={{ xs: 3, md: 5 }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack direction="row" spacing={1.5} sx={{ mb: 2.5, alignItems: 'center' }}>
                  <Box sx={{ width: 46, height: 46, display: 'grid', placeItems: 'center', borderRadius: 2.5, color: 'primary.main', bgcolor: isDark ? 'rgba(167,139,250,0.1)' : 'rgba(79,70,229,0.07)' }}>
                    <WorkOutlineRoundedIcon />
                  </Box>
                  <Box>
                    <Typography variant="h6">Software Engineer</Typography>
                    <Typography color="primary.main" variant="body2" sx={{ fontWeight: 650 }}>Hyperminds Tech Private Limited</Typography>
                  </Box>
                </Stack>
                <Stack spacing={1.2} color="text.secondary">
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><CalendarMonthOutlinedIcon sx={{ fontSize: 18 }} /><Typography variant="body2">Oct 2024 — Present</Typography></Stack>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><LocationOnOutlinedIcon sx={{ fontSize: 18 }} /><Typography variant="body2">Pune, Maharashtra</Typography></Stack>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 8 }}>
                <Box component="ul" sx={{ pl: 2.25, m: 0, color: 'primary.main' }}>
                  {responsibilities.map((item, index) => (
                    <motion.li key={item} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.4 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.15, lineHeight: 1.72, pl: 0.4 }}>{item}</Typography>
                    </motion.li>
                  ))}
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mt: 2.5 }}>
                  {technologies.map((tech) => <Chip key={tech} label={tech} size="small" variant="outlined" sx={{ borderColor: 'divider', bgcolor: isDark ? 'rgba(167,139,250,0.05)' : '#F8FAFC' }} />)}
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </MotionBox>
      </Container>
    </Box>
  );
}
