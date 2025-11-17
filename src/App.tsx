import React, { useLayoutEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Box from '@mui/material/Box';

const App = () => {

    const [rows, setRows] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('info')

    const columns = [
        {
          field: 'Wall',
          color: 'Color',
          climbNumber: 'Climb Number',
          grade: 'Grade',
          vote: 'Vote',
        },
    ]

    useLayoutEffect(() => {
        const fetchData = async () => {
            try {
                const result = await BoulderService.getBoulders();
                setRows(result);
            } catch (error) {
                setSnackbarMessage('An error please try again later.')
                setSnackbarSeverity('error')
                setSnackbarOpen(true);
            } finally {
                setLoading(false);
            }
        }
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
                error={error}
                slotProps={{
                    loadingOverlay: {
                        variant: 'skeleton',
                        noRowsVariant: 'skeleton',
                    },
                }}
            />
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} // Position the snackbar
            >
                <MuiAlert severity={snackbarSeverity}>
                    {snackbarMessage}
                </MuiAlert>
            </Snackbar>
        </Box>
    );
};

export default App;