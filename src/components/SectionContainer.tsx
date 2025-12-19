'use client';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { SxProps, Theme } from '@mui/material/styles';

interface SectionContainerProps {
    id: string;
    children: React.ReactNode;
    sx?: SxProps<Theme>;
}

export default function SectionContainer({ id, children, sx }: SectionContainerProps) {
    return (
        <Box
            component="section"
            id={id}
            sx={{
                py: { xs: 8, md: 12 },
                ...sx,
            }}
        >
            <Container maxWidth="lg">{children}</Container>
        </Box>
    );
}
