'use client';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import SectionContainer from './SectionContainer';
import { motion } from 'framer-motion';

export default function About() {
    return (
        <SectionContainer id="about">
            <Box component={motion.div} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', mr: 2 }}>
                        <Box component="span" sx={{ color: 'primary.main', mr: 1 }}>01.</Box>
                        About Me
                    </Typography>
                    <Box sx={{ flexGrow: 1, height: '1px', bgcolor: '#233554', maxWidth: '300px' }} />
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { md: '3fr 2fr' }, gap: 4 }}>
                    <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                            Hello! My name is Omar Alfaqeeh, and I’m a Full‑Stack Developer who enjoys creating things that live on the internet.
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                           Over time, I’ve learned how to build complete web experiences from start to finish. On the front end, I create responsive, modern user interfaces using HTML, CSS, JavaScript, and frameworks like React.js and Next.js, with clean component structure and polished UI using MUI.

On the back end, I build RESTful APIs with Node.js and Express.js, integrate applications with MongoDB, and handle core features like CRUD operations, data validation, and structured, scalable server-side code.
                        </Typography>
                        <Typography variant="body1">
                         In short, I can:

Build modern, responsive websites that work smoothly on all screens,

Develop front-end interfaces with reusable components and strong UX,

Create admin dashboards and CRUD management systems,

Build REST APIs and integrate them with a database,

Deliver clean, maintainable code with reliable performance
                        </Typography>
                    </Box>
                    {/* Placeholder for Image if needed later */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Box sx={{
                            width: '250px',
                            height: '250px',
                            border: '2px solid #64ffda',
                            borderRadius: '4px',
                            padding:"10px",
                            position: 'relative',
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                top: '15px',
                                left: '15px',
                                width: '100%',
                                height: '100%',
                                border: '2px solid #64ffda',
                                borderRadius: '4px',
                                zIndex: -1,
                                opacity: 0.5
                            }
                        }}>
                             <Typography variant="body1" sx={{textAlign:"center"}}>
                           Full‑Stack Developer with 1 year experience, ready for any project: responsive websites, modern UI, CRUD dashboards, RESTful APIs, MongoDB integration.
                        </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </SectionContainer>
    );
}
