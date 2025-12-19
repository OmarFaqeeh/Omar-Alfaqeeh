'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

const certifications = [
    {
        title: 'CS50: Introduction to Computer Science',
        issuer: 'Harvard University',
    },
    {
        title: 'Developing Back-End Apps with Node.js and Express',
        issuer: 'IBM (Coursera)',
    },
];

export default function Certifications() {
    return (
        <SectionContainer id="certifications">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mr: 2 }}>
                        <Box component="span" sx={{ color: 'primary.main', mr: 1 }}>05.</Box>
                        Certifications
                    </Typography>
                    <Box sx={{ flexGrow: 1, height: '1px', bgcolor: '#233554', maxWidth: '300px' }} />
                </Box>

                <List>
                    {certifications.map((cert, index) => (
                        <ListItem key={index} sx={{ mb: 2, bgcolor: '#112240', borderRadius: 1 }}>
                            <ListItemIcon>
                                <WorkspacePremiumIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText
                                primary={
                                    <Typography variant="h6" sx={{ color: '#e6f1ff' }}>
                                        {cert.title}
                                    </Typography>
                                }
                                secondary={
                                    <Typography variant="body2" sx={{ color: '#8892b0' }}>
                                        {cert.issuer}
                                    </Typography>
                                }
                            />
                        </ListItem>
                    ))}
                </List>
            </Box>
        </SectionContainer>
    );
}
