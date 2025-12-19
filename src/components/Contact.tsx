'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <SectionContainer id="contact">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography variant="h6" color="primary" sx={{ fontFamily: 'monospace', mb: 2 }}>
                        06. What’s Next?
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 3 }}>
                        Get In Touch
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#8892b0', maxWidth: '600px', mx: 'auto', mb: 6 }}>
                       I’m currently open to new opportunities in web development. If you have a role, project, or collaboration in mind—or just want to say hi—feel free to reach out. I’ll do my best to get back to you as soon as possible.

                    </Typography>
                </Box>

                <Grid container spacing={4} justifyContent="center">
                   <Typography variant="body1" sx={{ color: '#8892b0', maxWidth: '600px', mx: 'auto', mb: 6 }}>
                        My phone Number : +966 58 255 3328
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#8892b0', maxWidth: '600px', mx: 'auto', mb: 6 }}>
                        My Email : omar.faqeeh12@gmail.com
                    </Typography>
                </Grid>

                <Box sx={{ textAlign: 'center', mt: 8 }}>
                    <IconButton href="https://github.com/OmarFaqeeh" target="_blank" sx={{ color: '#ccd6f6', '&:hover': { color: '#64ffda' } }}>
                        <GitHubIcon fontSize="large" />
                    </IconButton>
                    <IconButton href="https://linkedin.com" target="_blank" sx={{ color: '#ccd6f6', '&:hover': { color: '#64ffda' }, mx: 2 }}>
                        <LinkedInIcon fontSize="large" />
                    </IconButton>
                    <IconButton href="https://www.youtube.com/@%D8%B9%D8%A7%D9%84%D9%85%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D9%88%D8%A8-%D8%B09%D9%8A" target="_blank" sx={{ color: '#ccd6f6', '&:hover': { color: '#64ffda' } }}>
                        <YouTubeIcon fontSize="large" />
                    </IconButton>
                </Box>
            </Box>
        </SectionContainer>
    );
}
