'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

const techStack = [
    { name: 'HTML', category: 'Frontend' },
    { name: 'CSS', category: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'React.js', category: 'Frontend' },
    { name: 'MUI', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'MongoDB', category: 'Backend' },
];

export default function TechStack() {
    return (
        <SectionContainer id="tech-stack">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mr: 2 }}>
                        <Box component="span" sx={{ color: 'primary.main', mr: 1 }}>03.</Box>
                        Tech Stack
                    </Typography>
                    <Box sx={{ flexGrow: 1, height: '1px', bgcolor: '#233554', maxWidth: '300px' }} />
                </Box>

                <Grid container spacing={2}>
                    {techStack.map((tech, index) => (
                        <Grid size={{ xs: 6, sm: 4, md: 3 }} key={index}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 2,
                                    textAlign: 'center',
                                    bgcolor: 'rgba(100, 255, 218, 0.1)',
                                    color: 'primary.main',
                                    border: '1px solid #64ffda',
                                    fontFamily: 'monospace',
                                    transition: 'all 0.2s ease-in-out',
                                    '&:hover': {
                                        bgcolor: 'rgba(100, 255, 218, 0.2)',
                                        transform: 'translateY(-5px)',
                                    }
                                }}
                            >
                                {tech.name}
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </SectionContainer>
    );
}
