import { Box, Typography, Container, Grid, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import ApiRoundedIcon from '@mui/icons-material/ApiRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import { accents } from '../theme';

const MotionBox = motion.create(Box);

const highlights = [
  { icon: <CodeRoundedIcon />, title: 'Frontend Engineering', desc: 'React.js, Redux, React Query, Next.js, responsive interfaces', color: accents.blue },
  { icon: <AccountTreeRoundedIcon />, title: 'Workflow Interfaces', desc: 'React Flow, ETL pipelines, CRM modules, reusable UI systems', color: accents.purple },
  { icon: <ApiRoundedIcon />, title: 'Backend & APIs', desc: 'Python, FastAPI, Node.js, REST APIs, third-party integrations', color: accents.green },
  { icon: <SchoolRoundedIcon />, title: 'Engineering Foundations', desc: 'DSA, OOP, DBMS, operating systems, product collaboration', color: accents.orange },
];

export default function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box id="about" className={isDark ? 'bg-grid' : undefined} sx={{ py: { xs: 7, md: 11 }, background: isDark ? '#090D1A' : '#FFFFFF' }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'start' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
              <Typography variant="overline" sx={{ display: 'block', letterSpacing: 2.4, fontWeight: 750, color: 'primary.main' }}>About me</Typography>
              <Typography variant="h3" sx={{ mt: 0.5, mb: 2, fontSize: { xs: '2rem', md: '2.65rem' } }}>
                Building useful products with clarity and care.
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.85, fontSize: '1.03rem' }}>
                I’m a Software Engineer with 2+ years of experience developing web applications using React.js,
                JavaScript (ES6+), Redux, Material UI, Python, and FastAPI. My work spans frontend development,
                REST API integration, backend services, workflow automation, third-party integrations, and production support.
              </Typography>

              <Paper elevation={0} sx={{ mt: 3.5, p: 2.5, border: '1px solid', borderColor: 'divider', bgcolor: isDark ? 'rgba(17,24,39,0.78)' : '#F8FAFC', borderRadius: 3 }}>
                <StackLabel label="Education" />
                <Typography sx={{ mt: 1, fontWeight: 700 }}>Sipna College of Engineering and Technology</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>Bachelor of Engineering in Computer Science</Typography>
                <Typography variant="body2" color="text.secondary">CGPA: 8.3/10 · Aug 2019 – May 2023 · Amravati, Maharashtra</Typography>
              </Paper>
            </MotionBox>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Grid container spacing={2}>
              {highlights.map((item, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={item.title}>
                  <MotionBox initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ delay: index * 0.1, duration: 0.5 }} sx={{ height: '100%' }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        height: '100%',
                        minHeight: 190,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: isDark ? 'rgba(17,24,39,0.7)' : '#FFFFFF',
                        boxShadow: isDark ? 'none' : '0 12px 34px rgba(16,24,40,0.055)',
                        transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                        '&:hover': { transform: 'translateY(-5px)', borderColor: isDark ? `${item.color}80` : 'rgba(79,70,229,0.3)', boxShadow: isDark ? `0 18px 40px ${item.color}18` : '0 18px 44px rgba(16,24,40,0.09)' },
                      }}
                    >
                      <Box sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 2.5, mb: 2, color: isDark ? item.color : 'primary.main', bgcolor: isDark ? `${item.color}12` : 'rgba(79,70,229,0.07)' }}>{item.icon}</Box>
                      <Typography variant="h6" sx={{ mb: 0.75, fontSize: '1rem' }}>{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>{item.desc}</Typography>
                    </Paper>
                  </MotionBox>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function StackLabel({ label }) {
  return <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 750, letterSpacing: 1.5 }}>{label}</Typography>;
}
