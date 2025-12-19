'use client';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { motion } from 'framer-motion';

export default function Hero() {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToProjects = () => {
        const element = document.getElementById('services');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Box
            component="section"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                pt: { xs: 10, md: 0 },
            }}
        >
            <Container maxWidth="lg">
                <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Typography variant="h6" color="primary" sx={{ mb: 2, fontFamily: 'monospace' }}>
                        Hi, my name is
                    </Typography>
                </Box>

                <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                    <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4.5rem' }, mb: 1 }}>
                        Omar Alfaqeeh.
                    </Typography>
                </Box>

                <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                    <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '4rem' }, color: 'text.secondary', mb: 3 }}>
                        I build things for the web.
                    </Typography>
                </Box>

                <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                    <Typography variant="body1" sx={{ maxWidth: '600px', mb: 5, fontSize: '1.1rem' }}>
                        I’m a Full‑Stack developer. I provide practical web solutions from concept to launch—modern UI, reliable performance, user‑focused.
                    </Typography>
                </Box>

                <Box component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                    <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        onClick={scrollToProjects}
                        sx={{ mr: 2, py: 1.5, px: 4, fontSize: '1rem' }}
                    >
                        View Projects
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={scrollToContact}
                        sx={{ py: 1.5, px: 4, fontSize: '1rem', color: '#0a192f', fontWeight: 'bold' }}
                    >
                        Contact Me
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}
