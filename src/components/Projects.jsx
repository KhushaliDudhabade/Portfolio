import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Button,
  Stack,
  Grid,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { accents } from "../theme";

const MotionCard = motion.create(Card);

const projects = [
  {
    title: "Sigma CRM",
    subtitle: "Enterprise CRM Platform",
    date: "Mar 2026 — Present",
    color: accents.purple,
    description:
      "Full-stack CRM modules for lead, contact, company, deal, and sales pipeline management, plus customer support and marketing automation.",
    tech: ["React.js", "React Query", "React Flow", "FastAPI", "PostgreSQL"],
    contributions: [
      "Engineered configurable workflow automation with triggers, nested conditions, scheduled execution, and background processing.",
      "Implemented backend services with FastAPI, SQLAlchemy, and PostgreSQL for business logic, validation, and multi-tenant operations.",
      "Integrated Microsoft Graph, Gmail APIs, Google Calendar, and AWS SES for approvals, meetings, email reporting, and asynchronous processing.",
    ],
    live: "https://www.sigma.hyperminds.tech/crm",
    github: null,
  },
  {
    title: "Skyshift ETL",
    subtitle: "ETL & Data Integration Platform",
    date: "Jan 2025 — Feb 2026",
    color: accents.blue,
    description:
      "Multi-tenant ETL platform supporting scheduled and on-demand data pipelines with configurable, validation-aware workflow editors.",
    tech: ["React.js", "Redux", "React Flow", "FastAPI"],
    contributions: [
      "Created React Flow pipeline editors with connector configuration, entity selection, fuzzy-assisted field mapping, and execution controls.",
      "Connected FastAPI REST APIs with Salesforce, Snowflake, Databricks, HubSpot, GitHub, Jira, Oracle, and MSSQL.",
      "Supported OAuth 2.0, Basic and token authentication, webhooks, cancellation, logs, and analytics.",
    ],
    live: "https://www.linkedin.com/company/skyshift-data-integration/posts/",
    github: null,
  },
  {
    title: "Personal Finance Tracker",
    subtitle: "Full-Stack Web Application",
    date: "Sept 2024",
    color: accents.green,
    description:
      "Personal finance dashboard for tracking income, expenses, and account balances with secure authentication and visual spending insights.",
    tech: ["React.js", "JavaScript", "Firebase", "Cloud Firestore"],
    contributions: [
      "Built income, expense, and balance tracking in a clear responsive dashboard.",
      "Used Firebase Authentication and Cloud Firestore for private, real-time user data.",
      "Added interactive charts to make spending patterns and financial trends easier to understand.",
    ],
    live: null,
    github: "https://github.com/KhushaliDudhabade/personalFinanceTracker",
  },
];

export default function Projects() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      id="projects"
      className={isDark ? "bg-grid" : undefined}
      sx={{ py: { xs: 7, md: 11 }, background: isDark ? "#090D1A" : "#FFFFFF" }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="overline"
            sx={{ display: "block", letterSpacing: 2.4, fontWeight: 750, color: "primary.main" }}
          >
            Selected work
          </Typography>
          <Typography
            variant="h3"
            sx={{ mt: 0.5, mb: 1.5, fontSize: { xs: "2rem", md: "2.65rem" } }}
          >
            Products built for real business workflows.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 690, mb: 5, lineHeight: 1.75 }}>
            Enterprise CRM, workflow automation, ETL integrations, and a personal product that show
            both frontend depth and full-stack delivery.
          </Typography>
        </motion.div>

        <Grid container spacing={2.5}>
          {projects.map((project, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={project.title}>
              <MotionCard
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: isDark ? "rgba(17,24,39,0.72)" : "#FFFFFF",
                  boxShadow: isDark ? "none" : "0 14px 38px rgba(16,24,40,0.06)",
                  position: "relative",
                  overflow: "hidden",
                  transition:
                    "transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: "0 0 auto",
                    height: 4,
                    background: isDark ? project.color : "linear-gradient(90deg, #4F46E5, #7C3AED)",
                  },
                  "&:hover": {
                    transform: "translateY(-7px)",
                    borderColor: isDark ? `${project.color}70` : "rgba(79,70,229,0.3)",
                    boxShadow: isDark
                      ? `0 20px 45px ${project.color}14`
                      : "0 22px 50px rgba(16,24,40,0.1)",
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, p: 3, pt: 3.5 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ mb: 0.75, alignItems: "start", justifyContent: "space-between" }}
                  >
                    <Typography variant="h6">{project.title}</Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    color="primary.main"
                    sx={{ fontWeight: 650, mb: 1.25 }}
                  >
                    {project.subtitle}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.75}
                    color="text.secondary"
                    sx={{ mb: 2, alignItems: "center" }}
                  >
                    <CalendarMonthOutlinedIcon sx={{ fontSize: 16 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {project.date}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2.25, lineHeight: 1.7 }}
                  >
                    {project.description}
                  </Typography>

                  <Box
                    component="ul"
                    sx={{ pl: 2.1, mb: 2.5, color: isDark ? project.color : "primary.main" }}
                  >
                    {project.contributions.map((contribution) => (
                      <Typography
                        component="li"
                        variant="caption"
                        color="text.secondary"
                        key={contribution}
                        sx={{ mb: 0.7, pl: 0.25, lineHeight: 1.55 }}
                      >
                        {contribution}
                      </Typography>
                    ))}
                  </Box>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.65 }}>
                    {project.tech.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: "0.68rem",
                          borderColor: "divider",
                          bgcolor: isDark ? `${project.color}08` : "#FAFBFC",
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>

                <Stack direction="row" spacing={1} sx={{ p: 3, pt: 0 }}>
                  {project.live && (
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<LaunchRoundedIcon />}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live
                    </Button>
                  )}
                  {project.github && (
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View code
                    </Button>
                  )}
                </Stack>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
