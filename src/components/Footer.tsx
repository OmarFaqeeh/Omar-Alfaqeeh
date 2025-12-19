'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';

export default function Footer() {
    return (
        <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: '#020c1b', textAlign: 'center' }}>
            <Container maxWidth="sm">
                <Typography variant="body2" color="text.secondary">
                    {'Designed & Built by '}
                    <Link color="primary" href="#">
                        Omar Alfaqeeh
                    </Link>
                    {' © '}
                    {new Date().getFullYear()}
                </Typography>
            </Container>
        </Box>
    );
}
