import { useLayoutEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import { BoulderService } from "./services/boulder-service";
import type { Boulder } from "./api/boulder";
import { Snackbar } from "@mui/material";
import { Alert } from '@mui/material';

const App = () => {

    const [rows, setRows] = useState<Boulder[]>([]);
    const [loading, setLoading] = useState(true);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');

    const columns = [
        { field: 'Wall' },
        { field: 'Color' },
        { field: 'Climb Number' },
        { field: 'Grade' },
        { field: 'Set Date' },
        { field: 'Remove Date' }
    ]

    useLayoutEffect(() => {
        const fetchData = async () => {
            try {
                const result: Boulder[] = await BoulderService.fetchBoulders();
                setRows(result)
            } catch (error) {
                setSnackbarMessage('An error please try again later.')
                setSnackbarOpen(true);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    return (
        <Box sx={{ height: 400, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 25,
                        },
                    },
                }}
                pageSizeOptions={[15]}
                loading={loading}
                slotProps={{
                    loadingOverlay: {
                        variant: 'skeleton',
                        noRowsVariant: 'skeleton',
                    },
                }}
            />
            {/* TODO : Convert to custom error overlay */}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity="error">
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default App;