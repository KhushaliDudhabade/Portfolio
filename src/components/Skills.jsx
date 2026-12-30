import { Box, Typography, Container, Chip, Paper, Grid, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { accents } from '../theme';

const MotionPaper = motion.create(Paper);

const skillCategories = [
  { title: 'Languages', skills: ['JavaScript (ES6+)', 'Python'], color: accents.orange },
  { title: 'Frontend', skills: ['React.js', 'Redux', 'React Query', 'React Flow', 'Next.js', 'HTML5', 'CSS3', 'Material UI'], color: accents.blue },
  { title: 'Backend & APIs', skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'], color: accents.purple },
  { title: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'Firebase Firestore'], color: accents.magenta },
  { title: 'Integrations & Tools', skills: ['Git', 'GitHub', 'Postman', 'Microsoft Graph', 'Gmail APIs', 'AWS SES'], color: accents.green },
  { title: 'AI & Foundations', skills: ['Flowise AI', 'Prompt Engineering', 'LLM Fundamentals', 'DSA', 'OOP', 'DBMS'], color: accents.cyan },
];

export default function Skills() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box id="skills" className={isDark ? 'bg-grid' : undefined} sx={{ py: { xs: 7, md: 11 }, background: isDark ? '#090D1A' : '#F7F8FC' }}>
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <Typography variant="overline" sx={{ display: 'block', letterSpacing: 2.4, fontWeight: 750, color: 'primary.main' }}>Technical toolkit</Typography>
          <Typography variant="h3" sx={{ mt: 0.5, mb: 1.5, fontSize: { xs: '2rem', md: '2.65rem' } }}>Skills that support the full product cycle.</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 680, mb: 5, lineHeight: 1.75 }}>
            From responsive interfaces and state management to API integration, backend services, data stores, and production tooling.
          </Typography>
        </motion.div>

        <Grid container spacing={2.25}>
          {skillCategories.map((category, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={category.title}>
              <MotionPaper
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                elevation={0}
                sx={{
                  p: 2.75,
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: isDark ? 'rgba(17,24,39,0.72)' : '#FFFFFF',
                  boxShadow: isDark ? 'none' : '0 10px 28px rgba(16,24,40,0.045)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                  '&:hover': { transform: 'translateY(-5px)', borderColor: isDark ? `${category.color}70` : 'rgba(79,70,229,0.28)', boxShadow: isDark ? `0 16px 36px ${category.color}14` : '0 16px 38px rgba(16,24,40,0.08)' },
                }}
              >
                <Box sx={{ width: 36, height: 4, borderRadius: 99, bgcolor: isDark ? category.color : 'primary.main', mb: 2 }} />
                <Typography variant="h6" sx={{ mb: 2, fontSize: '1rem' }}>{category.title}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
                  {category.skills.map((skill) => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ borderColor: isDark ? `${category.color}45` : '#D9DDE8', bgcolor: isDark ? `${category.color}09` : '#FAFBFC', color: 'text.secondary' }} />
                  ))}
                </Box>
              </MotionPaper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
