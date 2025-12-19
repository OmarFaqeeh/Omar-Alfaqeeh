'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import YouTubeIcon from '@mui/icons-material/YouTube';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

export default function YouTube() {
    return (
        <SectionContainer id="youtube">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mr: 2 }}>
                        <Box component="span" sx={{ color: 'primary.main', mr: 1 }}>04.</Box>
                        YouTube Channel
                    </Typography>
                    <Box sx={{ flexGrow: 1, height: '1px', bgcolor: '#233554', maxWidth: '300px' }} />
                </Box>

                <Box sx={{ textAlign: 'center', p: 4, border: '1px solid #233554', borderRadius: 2, bgcolor: '#112240' }}>
                    <YouTubeIcon sx={{ fontSize: 60, color: '#ff0000', mb: 2 }} />
                    <Typography variant="h5" sx={{ color: '#e6f1ff', mb: 2, fontWeight: 'bold' }}>
                        Computer World Academy
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#8892b0', mb: 4, maxWidth: '600px', mx: 'auto' }}>
                        I create educational content for beginners in programming and web development. Join me to learn practical coding skills.
                    </Typography>
                    <Button
                        variant="outlined"
                        color="primary"
                        href="https://www.youtube.com/@%D8%B9%D8%A7%D9%84%D9%85%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D9%88%D8%A8-%D8%B09%D9%8A" // Placeholder URL
                        target="_blank"
                        rel="noopener noreferrer"
                        size="large"
                    >
                        Visit Channel
                    </Button>
                </Box>
            </Box>
        </SectionContainer>
    );
}
