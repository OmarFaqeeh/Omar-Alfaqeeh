'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import WebIcon from '@mui/icons-material/Web';
import DashboardIcon from '@mui/icons-material/Dashboard';
import StorageIcon from '@mui/icons-material/Storage';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

const services = [
    {
        title: 'Web Development',
        description: 'Building responsive company websites and e-commerce stores that drive growth.',
        icon: <WebIcon fontSize="large" color="primary" />,
    },
    {
        title: 'Admin Dashboards',
        description: 'Creating powerful control panels and CRUD management systems for your business data.',
        icon: <DashboardIcon fontSize="large" color="primary" />,
    },
    {
        title: 'Backend Development',
        description: 'Designing robust RESTful APIs and seamless database integration for scalable apps.',
        icon: <StorageIcon fontSize="large" color="primary" />,
    },
];

export default function Services() {
    return (
        <SectionContainer id="services">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mr: 2 }}>
                        <Box component="span" sx={{ color: 'primary.main', mr: 1 }}>02.</Box>
                        Services
                    </Typography>
                    <Box sx={{ flexGrow: 1, height: '1px', bgcolor: '#233554', maxWidth: '300px' }} />
                </Box>

                <Grid container spacing={3}>
                    {services.map((service, index) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index}>
                            <Box
                                component={motion.div}
                                whileHover={{ y: -10 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <Card sx={{
                                    height: '100%',
                                    bgcolor: '#112240',
                                    color: 'text.primary',
                                    boxShadow: '0 10px 30px -15px rgba(2,12,27,0.7)',
                                    border: '1px solid transparent',
                                    '&:hover': {
                                        borderColor: 'primary.main',
                                    }
                                }}>
                                    <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                                        <Box sx={{ mb: 2 }}>{service.icon}</Box>
                                        <Typography variant="h5" component="h3" sx={{ mb: 2, fontWeight: 'bold', color: '#e6f1ff' }}>
                                            {service.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#8892b0' }}>
                                            {service.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </SectionContainer>
    );
}
