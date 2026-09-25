import { useState } from 'react';
import { useI18n, Lang } from './i18n';
import LanguageIcon from '@mui/icons-material/Language';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialOceanic } from 'react-syntax-highlighter/dist/esm/styles/prism';

const startText = `@WebApplication
public final class Application {

    public static void main(String[] args) {
        Iridium.run(Application.class, args);
    }
}

@RestController
public final class HelloController {

    @GET("/hello")
    public Response<?> hello(@RequestParam(defaultValue = "world") String name) {
        return Response.ok("Hello, " + name + "!");
    }
}`;

const gradleText = `plugins {
    id 'cc.asylum.iridium' version '1.0.0'
}

repositories {
    maven { url 'https://mvn.asylum.cc' }
}

dependencies {
    implementation 'cc.asylum.iridium:iridium-openapi:1.0.0'
    runtimeOnly 'cc.asylum.iridium:iridium-hot-reloading:1.0.0'
}

tasks.named('run') {
    def agent = configurations.runtimeClasspath.files.find {
        it.name.startsWith('iridium-hot-reloading')
    }

    jvmArgs "-javaagent:\${agent.absolutePath}"
}`;

function CodeBlock({ text, language, wide }: { text: string; language: string; wide?: boolean }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    });
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <Button
        onClick={copy}
        size="small"
        sx={{
          position: 'absolute',
          top: 10,
          right: 10,
          zIndex: 1,
          minWidth: 0,
          px: 1.25,
          py: 0.25,
          color: '#b0bec5',
          borderColor: '#37474f',
          fontSize: 12,
          '&:hover': { borderColor: '#82aaff', color: '#eeffff' },
        }}
        variant="outlined"
      >
        {copied ? t.copied : t.copy}
      </Button>
      <SyntaxHighlighter
        language={language}
        style={materialOceanic}
        customStyle={{
          margin: 0,
          padding: 24,
          paddingRight: 80,
          borderRadius: 2,
          fontSize: wide ? 11.5 : 13.5,
          lineHeight: wide ? 1.35 : 1.7,
          fontFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        {text}
      </SyntaxHighlighter>
    </Box>
  );
}

const languages: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
];

function LangSwitch() {
  const { lang, setLang } = useI18n();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);

  return (
    <Box onMouseEnter={(event) => setAnchor(event.currentTarget)} onMouseLeave={() => setAnchor(null)}>
      <IconButton aria-label="Language" sx={{ color: 'text.primary', ml: 1 }}>
        <LanguageIcon />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5,
              minWidth: 168,
              border: 1,
              borderColor: 'divider',
              boxShadow: '0 8px 24px rgba(11, 58, 110, 0.08)',
            },
          },
          list: { onMouseLeave: () => setAnchor(null), sx: { py: 0.5 } },
        }}
        sx={{ pointerEvents: 'none' }}
        disableAutoFocusItem
      >
        {languages.map((language) => (
          <MenuItem
            key={language.code}
            selected={language.code === lang}
            onClick={() => {
              setLang(language.code);
              setAnchor(null);
            }}
            sx={{
              pointerEvents: 'auto',
              mx: 0.5,
              borderRadius: 0.5,
              fontSize: 14,
              fontWeight: language.code === lang ? 600 : 500,
              '&.Mui-selected': { bgcolor: 'background.paper' },
              '&.Mui-selected:hover': { bgcolor: 'background.paper' },
            }}
          >
            {language.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}

function App() {
  const { t } = useI18n();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 72 }}>
            <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {t.nav.map((item) => (
                <Link key={item.label} href={item.href} underline="none" color="text.primary" sx={{ fontSize: 15, fontWeight: 500, '&:hover': { color: 'secondary.main' } }}>
                  {item.label}
                </Link>
              ))}
            </Stack>
            <Box sx={{ flexGrow: 1 }} />
            <LangSwitch />
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 }  }}>
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Typography variant="h1" sx={{ fontSize: { xs: 40, md: 52 } }}>
                {t.heroTitle}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2, fontSize: { xs: 18, md: 22 }, lineHeight: 1.6 }}>
                {t.heroBody}
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
                <Button href="#start" variant="contained" color="primary" size="large">
                  {t.getStarted}
                </Button>
                <Button href="#why" variant="outlined" color="primary" size="large">
                  {t.why}
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, lg: 7 }}>
              <CodeBlock text={gradleText} language="groovy" wide />
            </Grid>
          </Grid>
        </Container>





      </Box>


      
        <Box id="why" sx={{ bgcolor: 'background.paper', borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 42 } }}>
              {t.whyTitle}
            </Typography>
            <Grid container spacing={4} sx={{ mt: 1 }}>
              {t.reasons.map((reason) => (
                <Grid key={reason.title} size={{ xs: 12, sm: 6 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: 18 }}>{reason.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.6 }}>
                    {reason.body}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

      
        <Box id="maintainers" sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 42 } }}>
              {t.maintainers}
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 4, alignItems: 'center' }}>
              <Avatar
                alt="yyuh"
                src={`${process.env.PUBLIC_URL}/yyuh.png`}
                sx={{ width: 56, height: 56 }}
              />
              <Box>
                <Link href="https://codeberg.org/yyuh" underline="none" color="text.primary" sx={{ fontWeight: 600, fontSize: 18, '&:hover': { color: 'secondary.main' } }}>
                  yyuh
                </Link>
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  Dustin
                </Typography>
              </Box>
            </Stack>
          </Container>
        </Box>


        <Box id="start" sx={{ bgcolor: 'background.paper', borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 42 } }}>
              {t.getStarted}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 3, fontSize: 18 }}>
              {t.startLead}
            </Typography>
            <CodeBlock text={startText} language="java" />
          </Container>
        </Box>



      <Box id="contact" component="footer" sx={{ borderTop: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 3 }}>
          <Typography color="text.secondary" sx={{ fontSize: 14 }}>
            © {new Date().getFullYear()} Iridium
          </Typography>
          <Link href="https://codeberg.org/iridium-projects" underline="none" color="text.primary" sx={{ fontSize: 15, fontWeight: 500, '&:hover': { color: 'secondary.main' } }}>
            Codeberg
          </Link>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
