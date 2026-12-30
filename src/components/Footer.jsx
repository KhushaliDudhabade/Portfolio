import { Box, Typography, Container, IconButton, Stack } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

const socialLinks = [
  { label: 'GitHub profile', href: 'https://github.com/KhushaliDudhabade', icon: <GitHubIcon /> },
  { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/khushali-dudhabade-199a75221', icon: <LinkedInIcon /> },
  { label: 'Email Khushali', href: 'mailto:khushalidudhabade27@gmail.com', icon: <EmailIcon /> },
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 4, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography sx={{ fontWeight: 700, textAlign: { xs: 'center', sm: 'left' } }}>Khushali Dudhabade</Typography>
            <Typography variant="body2" color="text.secondary">React.js Developer · Python & FastAPI</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">© {new Date().getFullYear()} Designed and built with care.</Typography>
          <Stack direction="row" spacing={0.5}>
            {socialLinks.map((link) => (
              <IconButton key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={link.label} color="inherit" size="small">
                {link.icon}
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
