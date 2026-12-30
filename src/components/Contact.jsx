import { useRef, useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Paper, Stack, useTheme, Snackbar, Alert } from '@mui/material';
import { motion } from 'framer-motion';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import emailjs from '@emailjs/browser';

const MotionBox = motion.create(Box);

const contactLinks = [
  { icon: <EmailOutlinedIcon />, label: 'Email', value: 'khushalidudhabade27@gmail.com', href: 'mailto:khushalidudhabade27@gmail.com' },
  { icon: <PhoneOutlinedIcon />, label: 'Phone', value: '+91 76664 86079', href: 'tel:+917666486079' },
  { icon: <LinkedInIcon />, label: 'LinkedIn', value: 'khushali-dudhabade', href: 'https://www.linkedin.com/in/khushali-dudhabade-199a75221' },
  { icon: <GitHubIcon />, label: 'GitHub', value: 'KhushaliDudhabade', href: 'https://github.com/KhushaliDudhabade' },
  { icon: <LanguageRoundedIcon />, label: 'Portfolio', value: 'portfolio-khushali27se.vercel.app', href: 'https://portfolio-khushali27se.vercel.app' },
];

const EMAILJS_SERVICE_ID = 'service_hqui1d6';
const EMAILJS_TEMPLATE_ID = 'template_aw9pr7p';
const EMAILJS_PUBLIC_KEY = 'fcEHhZhG-abpYIiPX';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const formRef = useRef();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setSnackbar({ open: true, message: 'Message sent. I’ll get back to you soon.', severity: 'success' });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSnackbar({ open: true, message: 'The message could not be sent. Please email me directly.', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box id="contact" className={isDark ? 'bg-grid' : undefined} sx={{ py: { xs: 7, md: 11 }, background: isDark ? '#090D1A' : '#F7F8FC' }}>
      <Container maxWidth="lg">
        <MotionBox initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <Typography variant="overline" sx={{ display: 'block', letterSpacing: 2.4, fontWeight: 750, color: 'primary.main' }}>Contact</Typography>
          <Typography variant="h3" sx={{ mt: 0.5, mb: 1.5, fontSize: { xs: '2rem', md: '2.65rem' } }}>Let’s build something useful.</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 640, mb: 5, lineHeight: 1.75 }}>
            I’m open to software engineering opportunities and product collaborations. Send a message or connect through any channel below.
          </Typography>

          <Grid container spacing={{ xs: 4, md: 5 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack spacing={1.25}>
                {contactLinks.map((link, index) => (
                  <motion.div key={link.label} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07, duration: 0.4 }}>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      component="a"
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      sx={{
                        alignItems: 'center',
                        textDecoration: 'none',
                        color: 'text.primary',
                        p: 1.5,
                        borderRadius: 2.5,
                        border: '1px solid transparent',
                        transition: 'all 0.22s ease',
                        '&:hover': { borderColor: 'divider', bgcolor: isDark ? 'rgba(167,139,250,0.05)' : '#F8FAFC', transform: 'translateX(4px)' },
                      }}
                    >
                      <Box sx={{ width: 42, height: 42, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 2.25, color: 'primary.main', bgcolor: isDark ? 'rgba(167,139,250,0.09)' : 'rgba(79,70,229,0.07)' }}>{link.icon}</Box>
                      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                        <Typography color="text.secondary" sx={{ fontSize: '0.72rem', fontWeight: 650 }}>{link.label}</Typography>
                        <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{link.value}</Typography>
                      </Box>
                      <ArrowOutwardRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </Stack>
                  </motion.div>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Paper elevation={0} component="form" ref={formRef} onSubmit={handleSubmit} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: isDark ? 'rgba(17,24,39,0.72)' : '#FFFFFF', boxShadow: isDark ? 'none' : '0 20px 55px rgba(16,24,40,0.07)' }}>
                <Typography variant="h5" sx={{ mb: 0.75 }}>Send a message</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Tell me about the role, product, or problem you’re working on.</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Name" name="from_name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField fullWidth label="Email" name="from_email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></Grid>
                  <Grid size={12}><TextField fullWidth label="Message" name="message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required multiline rows={5} /></Grid>
                  <Grid size={12}><Button type="submit" variant="contained" disabled={loading} endIcon={<SendRoundedIcon />} sx={{ px: 3 }}>{loading ? 'Sending…' : 'Send message'}</Button></Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </MotionBox>
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={5000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}
