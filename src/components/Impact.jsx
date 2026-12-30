import { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container, Grid, Paper, Button, Stack, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { accents } from '../theme';

const MotionBox = motion.create(Box);
const MotionPaper = motion.create(Paper);

const stats = [
  { icon: <WidgetsRoundedIcon />, value: 25, suffix: '+', label: 'Reusable components', color: accents.blue },
  { icon: <TrendingUpRoundedIcon />, value: 30, suffix: '%', label: 'Execution time reduced', color: accents.green },
  { icon: <RocketLaunchRoundedIcon />, value: 20, suffix: '+', label: 'Enhancements delivered', color: accents.orange },
  { icon: <CodeRoundedIcon />, value: 2, suffix: '+', label: 'Years of experience', color: accents.purple },
];

const valueProps = [
  'Builds reusable, responsive React.js interfaces for complex enterprise workflows.',
  'Connects frontend experiences to Python and FastAPI services with clear API contracts.',
  'Works across CRM, workflow automation, ETL pipelines, and third-party integrations.',
  'Troubleshoots production issues and improves performance with measurable outcomes.',
  'Collaborates across product, marketing, and business teams to ship useful features.',
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasAnimated.current) return;
      hasAnimated.current = true;
      const steps = 36;
      const increment = target / steps;
      let current = 0;
      const timer = window.setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          window.clearInterval(timer);
        } else setCount(Math.floor(current));
      }, 32);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <Typography ref={ref} sx={{ fontSize: { xs: '1.7rem', md: '2.1rem' }, fontWeight: 800 }}>{count}{suffix}</Typography>;
}

export default function Impact() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box id="impact" className={isDark ? 'bg-grid' : undefined} sx={{ py: { xs: 7, md: 11 }, background: isDark ? '#090D1A' : '#FFFFFF' }}>
      <Container maxWidth="lg">
        <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <Typography variant="overline" sx={{ display: 'block', letterSpacing: 2.4, fontWeight: 750, color: 'primary.main' }}>Measured contribution</Typography>
          <Typography variant="h3" sx={{ mt: 0.5, mb: 5, fontSize: { xs: '2rem', md: '2.65rem' } }}>Impact beyond feature delivery.</Typography>

          <Grid container spacing={2} sx={{ mb: 6 }}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
                <MotionPaper initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.45 }} elevation={0} sx={{ p: { xs: 2, md: 2.75 }, height: '100%', border: '1px solid', borderColor: 'divider', bgcolor: isDark ? 'rgba(17,24,39,0.72)' : '#FFFFFF', boxShadow: isDark ? 'none' : '0 10px 28px rgba(16,24,40,0.045)' }}>
                  <Box sx={{ color: isDark ? stat.color : 'primary.main', mb: 1 }}>{stat.icon}</Box>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>{stat.label}</Typography>
                </MotionPaper>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'stretch' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography variant="h4" sx={{ mb: 2.5 }}>What I bring to a product team</Typography>
              <Stack spacing={1.5}>
                {valueProps.map((item, index) => (
                  <motion.div key={item} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07, duration: 0.4 }}>
                    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                      <Box sx={{ mt: 0.15, width: 24, height: 24, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: '50%', color: 'primary.main', bgcolor: isDark ? 'rgba(167,139,250,0.1)' : 'rgba(79,70,229,0.08)' }}><CheckRoundedIcon sx={{ fontSize: 16 }} /></Box>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{item}</Typography>
                    </Stack>
                  </motion.div>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, height: '100%', border: '1px solid', borderColor: isDark ? 'rgba(167,139,250,0.22)' : 'rgba(79,70,229,0.16)', bgcolor: isDark ? 'rgba(17,24,39,0.76)' : '#FFFFFF', boxShadow: isDark ? 'none' : '0 18px 45px rgba(16,24,40,0.065)', borderRadius: 4 }}>
                <Typography variant="h5" sx={{ mb: 1.25 }}>Want the complete profile?</Typography>
                <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>Download my resume for the full experience, project, education, and technical skill details.</Typography>
                <Button variant="contained" size="large" startIcon={<DownloadRoundedIcon />} href="/resume.pdf" download="Khushali_Dudhabade_Resume.pdf">Download resume</Button>
              </Paper>
            </Grid>
          </Grid>
        </MotionBox>
      </Container>
    </Box>
  );
}
